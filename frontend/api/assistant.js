// Vercel function: keeps the Gemini key and the prompts off the browser.
const MODEL = 'gemini-2.5-flash';
const MAX_CHARS = 4000;
const MAX_TURNS = 12;

// The labels the scan model can return. Anything else is refused.
const CONDITIONS = [
  'Melanocytic Nevi',
  'Melanoma',
  'Benign Keratosis',
  'Basal Cell Carcinoma',
  'Actinic Keratoses',
  'Vascular Lesions',
  'Dermatofibroma',
];

// Never suggest self-treatment for cancers and pre-cancers.
const NEEDS_DOCTOR = ['Melanoma', 'Basal Cell Carcinoma', 'Actinic Keratoses'];

const LOOKUPS = {
  remedies: {
    prompt: (condition) =>
      `Based on the skin condition "${condition}", find up to 10 popular and generally safe home remedies. For each remedy, provide its name, a Google search link for more details, and a brief, practical direction on how to apply or use it on the affected skin area.`,
    schema: {
      type: "OBJECT",
      properties: {
        remedies: {
          type: "ARRAY",
          items: {
            type: "OBJECT",
            properties: {
              name: { type: "STRING" },
              link: { type: "STRING" },
              directions: { type: "STRING" },
            },
            required: ["name", "link", "directions"],
          },
        },
      },
    },
  },
  products: {
    prompt: (condition) =>
      `Based on the skin condition "${condition}", find up to 10 commercially available over-the-counter skincare products or product types that are commonly recommended. For each, provide the product name/type and a Google Shopping search link.`,
    schema: {
      type: "OBJECT",
      properties: {
        products: {
          type: "ARRAY",
          items: {
            type: "OBJECT",
            properties: {
              name: { type: "STRING" },
              link: { type: "STRING" },
            },
            required: ["name", "link"],
          },
        },
      },
    },
  },
  dermatologists: {
    prompt: (condition) =>
      `Find up to 10 dermatologists or specialized clinics in Nigeria known for treating "${condition}". For each, provide their name, city/address, a link to their official website or contact page, and their LinkedIn profile URL if available.`,
    schema: {
      type: "OBJECT",
      properties: {
        dermatologists: {
          type: "ARRAY",
          items: {
            type: "OBJECT",
            properties: {
              name: { type: "STRING" },
              location: { type: "STRING" },
              link: { type: "STRING" },
              linkedin: { type: "STRING" },
            },
            required: ["name", "location", "link"],
          },
        },
      },
    },
  },
};

const CHAT_PROMPT =
  'You are the DermaScan AI, an empathetic and knowledgeable AI assistant. A user is asking for more information about their diagnosed skin condition. Keep your answers helpful, safe, and clear. Also, whatever language is spoken to you, you must respond with that very language. Whether Yoruba, English, or Hausa or practically any other language.';

const isText = (v) => typeof v === 'string' && v.trim().length > 0 && v.length <= MAX_CHARS;

const sameHost = (origin, host) => {
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
};

const buildRequest = ({ kind, condition, history }) => {
  if (kind === 'chat') {
    const turns = Array.isArray(history) ? history.slice(-MAX_TURNS) : [];
    if (!turns.length || !turns.every((t) => isText(t?.text))) return null;
    // Gemini expects the conversation to open with the user.
    while (turns.length && turns[0].role !== 'user') turns.shift();
    if (!turns.length) return null;
    const topic = CONDITIONS.includes(condition) ? ` The scan suggested: ${condition}.${
          NEEDS_DOCTOR.includes(condition)
            ? ' This can be cancer: always urge the user to see a doctor soon, and never suggest home treatment.'
            : ''
        }` : '';
    return {
      systemInstruction: { parts: [{ text: CHAT_PROMPT + topic }] },
      contents: turns.map((t) => ({ role: t.role === 'user' ? 'user' : 'model', parts: [{ text: t.text }] })),
      generationConfig: { maxOutputTokens: 2048 },
    };
  }
  if (!Object.hasOwn(LOOKUPS, kind) || !CONDITIONS.includes(condition)) return null;
  if (kind !== 'dermatologists' && NEEDS_DOCTOR.includes(condition)) return null;
  const { prompt, schema } = LOOKUPS[kind];
  return {
    contents: [{ role: 'user', parts: [{ text: prompt(condition) }] }],
    generationConfig: { maxOutputTokens: 4096, responseMimeType: 'application/json', responseSchema: schema },
  };
};

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (req.headers.origin && !sameHost(req.headers.origin, req.headers.host)) {
    return res.status(403).json({ error: 'Forbidden' });
  }
  const key = (process.env.GEMINI_API_KEY || process.env.REACT_APP_GEMINI_API_KEY);
  if (!key) return res.status(503).json({ error: 'The assistant is not configured' });

  const body = buildRequest(req.body ?? {});
  if (!body) return res.status(400).json({ error: 'Invalid request' });

  const upstream = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify(body),
    }
  );
  if (!upstream.ok) {
    console.error('Gemini request failed', upstream.status);
    return res.status(502).json({ error: 'Upstream error' });
  }
  const data = await upstream.json();
  const text = (data?.candidates?.[0]?.content?.parts ?? []).map((p) => p.text ?? '').join('');
  return text ? res.status(200).json({ text }) : res.status(502).json({ error: 'Empty reply' });
};

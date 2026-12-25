// Vercel function: translates the About page only, so the key cannot be used for anything else.
const content = require('../src/content/about.json');

const LANGS = ['yo', 'ha', 'ig'];
const ENDPOINT = 'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0&from=en&to=';

module.exports = async (req, res) => {
  const { lang } = req.query;
  if (!LANGS.includes(lang)) return res.status(400).json({ error: 'Unsupported language' });
  const key = process.env.AZURE_TRANSLATOR_KEY;
  if (!key) return res.status(503).json({ error: 'Translation is not configured' });

  const names = Object.keys(content);
  const upstream = await fetch(ENDPOINT + lang, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Ocp-Apim-Subscription-Key': key,
      'Ocp-Apim-Subscription-Region': process.env.AZURE_TRANSLATOR_REGION || 'southafricanorth',
    },
    body: JSON.stringify(names.map((name) => ({ Text: content[name] }))),
  });
  if (!upstream.ok) {
    console.error('Translator request failed', upstream.status);
    return res.status(502).json({ error: 'Upstream error' });
  }
  const result = await upstream.json();
  // The text never changes, so let the CDN keep each language for a month.
  res.setHeader('Cache-Control', 'public, s-maxage=2592000');
  return res.status(200).json(Object.fromEntries(names.map((name, i) => [name, result[i].translations[0].text])));
};

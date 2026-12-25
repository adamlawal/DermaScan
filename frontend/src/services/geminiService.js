// All AI requests go through our own function, which holds the key and the prompts.
const ask = async (payload) => {
  const response = await fetch('/api/assistant', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!response.ok) throw new Error(`Assistant request failed with status ${response.status}`);
  return (await response.json()).text;
};

const lookup = async (kind, condition) => {
  try {
    return JSON.parse(await ask({ kind, condition }));
  } catch (error) {
    console.error('Assistant error:', error);
    return { error: 'Could not reach the assistant. Please try again.' };
  }
};

export const getHomeRemedies = (condition) => lookup('remedies', condition);
export const getSkincareProducts = (condition) => lookup('products', condition);
export const getDermatologists = (condition) => lookup('dermatologists', condition);

export const getChatbotResponse = async (condition, history) => {
  try {
    return await ask({
      kind: 'chat',
      condition,
      history: history.map(({ role, text }) => ({ role, text })),
    });
  } catch (error) {
    console.error('Chat error:', error);
    return "I'm having trouble connecting right now. Please try again in a moment.";
  }
};

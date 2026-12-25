// The translator key lives in the /api/translate function, never in the browser.
export async function translateAbout(lang) {
  const response = await fetch(`/api/translate?lang=${encodeURIComponent(lang)}`);
  if (!response.ok) throw new Error(`Translation failed with status ${response.status}`);
  return response.json();
}

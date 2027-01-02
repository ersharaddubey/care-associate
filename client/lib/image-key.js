// Stable content key for an image, based on its original address. Saved with the text overrides.
export const imageKey = (src) => {
  let h = 5381;
  for (const c of String(src)) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0;
  return 'img.' + h.toString(36);
};

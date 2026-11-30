const MAX = 1600;
function load(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => resolve({ img, url });
    img.onerror = () => reject(new Error('Could not read this image'));
    img.src = url;
  });
}
export function launchImageLibraryAsync(options = {}) {
  const quality = options.quality ?? 0.5;
  return new Promise((resolve) => {
    const input = document.createElement('input');
    input.type = 'file'; input.accept = 'image/*';
    input.onchange = async () => {
      const file = input.files && input.files[0];
      if (!file) return resolve({ canceled: true, assets: [] });
      try {
        const { img, url } = await load(file);
        const scale = Math.min(1, MAX / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale); canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        URL.revokeObjectURL(url);
        resolve({ canceled: false, assets: [{ uri: dataUrl, base64: dataUrl.split(',')[1], width: canvas.width, height: canvas.height }] });
      } catch { resolve({ canceled: true, assets: [] }); }
    };
    input.addEventListener('cancel', () => resolve({ canceled: true, assets: [] }));
    input.click();
  });
}
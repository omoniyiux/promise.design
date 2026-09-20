// Web equivalent of the mobile app's expo-image-picker helper — opens the
// browser's native file picker and resolves each selection to a data URL,
// matching the `string` URI shape the rest of the app already expects.
//
// Selections are downscaled to fit MAX_DIMENSION and re-encoded as JPEG so
// the resulting data URLs stay small enough to persist in localStorage
// (raw phone photos as base64 blow past the ~5MB quota and crash the app).
const MAX_DIMENSION = 1024;
const JPEG_QUALITY = 0.8;

function compressImage(file: File): Promise<string> {
  return new Promise((resolve) => {
    const objectUrl = URL.createObjectURL(file);
    const img = document.createElement("img");

    const fallbackToRawDataUrl = () => {
      URL.revokeObjectURL(objectUrl);
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.readAsDataURL(file);
    };

    img.onload = () => {
      try {
        const scale = Math.min(1, MAX_DIMENSION / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (!ctx) return fallbackToRawDataUrl();
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(objectUrl);
        resolve(canvas.toDataURL("image/jpeg", JPEG_QUALITY));
      } catch {
        fallbackToRawDataUrl();
      }
    };
    img.onerror = fallbackToRawDataUrl;
    img.src = objectUrl;
  });
}

export function pickImageFiles(multiple: boolean): Promise<string[]> {
  return new Promise((resolve) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.multiple = multiple;
    input.onchange = async () => {
      const files = Array.from(input.files ?? []);
      const uris = await Promise.all(files.map(compressImage));
      resolve(uris);
    };
    input.click();
  });
}

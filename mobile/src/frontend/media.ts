import { NativeModules, Platform } from "react-native";
export type LocalMedia = {
  uri: string;
  name: string;
  size: number;
  mime: string;
};
export async function pickLocalMedia(): Promise<LocalMedia | null> {
  if (Platform.OS !== "web") {
    if (!NativeModules.JWPreview)
      throw Error("Abra o APK de testes para selecionar arquivos do aparelho.");
    return NativeModules.JWPreview.pickMedia();
  }
  return new Promise((resolve) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/jpeg,image/png,image/webp,video/mp4";
    input.addEventListener(
      "change",
      () => {
        const f = input.files?.[0];
        resolve(
          f
            ? {
                uri: URL.createObjectURL(f),
                name: f.name,
                size: f.size,
                mime: f.type,
              }
            : null,
        );
      },
      { once: true },
    );
    input.addEventListener("cancel", () => resolve(null), { once: true });
    input.click();
  });
}
export function mediaValidation(file: LocalMedia) {
  if (
    !["image/jpeg", "image/png", "image/webp", "video/mp4"].includes(file.mime)
  )
    return "Selecione uma imagem JPG/PNG/WebP ou um vídeo MP4.";
  if (file.size > (file.mime.startsWith("video") ? 200 : 20) * 1024 * 1024)
    return file.mime.startsWith("video")
      ? "O vídeo deve ter até 200 MB."
      : "A imagem deve ter até 20 MB.";
  return "";
}

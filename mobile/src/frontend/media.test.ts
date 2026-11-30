import { expect, test } from "@jest/globals";
import { mediaValidation } from "./media";
test("valida tipo e limite de arquivos antes da publicação local", () => {
  expect(
    mediaValidation({
      uri: "file:///x",
      name: "x.jpg",
      size: 1024,
      mime: "image/jpeg",
    }),
  ).toBe("");
  expect(
    mediaValidation({
      uri: "file:///x",
      name: "x.jpg",
      size: 21 * 1024 * 1024,
      mime: "image/jpeg",
    }),
  ).toContain("20 MB");
  expect(
    mediaValidation({
      uri: "file:///x",
      name: "x.mp4",
      size: 201 * 1024 * 1024,
      mime: "video/mp4",
    }),
  ).toContain("200 MB");
  expect(
    mediaValidation({
      uri: "file:///x",
      name: "x.exe",
      size: 1024,
      mime: "application/octet-stream",
    }),
  ).toContain("Selecione uma imagem");
});

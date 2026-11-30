import { expect, test } from "@jest/globals";
import {
  demoRegisteredEmails,
  normalizeEmail,
  SignUpInput,
  validateSignUp,
} from "./signUp";

const valid: SignUpInput = {
  name: "Roberto Almeida",
  email: "roberto.almeida@gmail.com",
  password: "segredo1",
  confirmPassword: "segredo1",
};

test("aceita um cadastro válido", () => {
  expect(validateSignUp(valid, demoRegisteredEmails)).toBeNull();
});

test("devolve a mensagem do primeiro problema, na ordem do formulário", () => {
  const check = (changes: Partial<SignUpInput>) =>
    validateSignUp({ ...valid, ...changes }, demoRegisteredEmails);

  expect(check({ name: "  Ro " })).toBe("Erro: informe seu nome.");
  expect(check({ email: "roberto.almeida" })).toBe(
    "Erro: informe um e-mail válido.",
  );
  expect(check({ password: "12345", confirmPassword: "12345" })).toBe(
    "Erro: a senha deve ter pelo menos 6 caracteres.",
  );
  expect(check({ confirmPassword: "segredo2" })).toBe(
    "Erro: as senhas não conferem.",
  );
  // vários problemas ao mesmo tempo: aparece o primeiro (o nome)
  expect(check({ name: "", email: "x", password: "1" })).toBe(
    "Erro: informe seu nome.",
  );
});

test("avisa e-mail repetido sem diferenciar maiúsculas nem espaços", () => {
  expect(normalizeEmail("  ALUNO@Example.com ")).toBe("aluno@example.com");
  expect(
    validateSignUp({ ...valid, email: "  ALUNO@Example.com " }, [
      "aluno@example.com",
    ]),
  ).toBe("Erro: o e-mail já está cadastrado.");
});
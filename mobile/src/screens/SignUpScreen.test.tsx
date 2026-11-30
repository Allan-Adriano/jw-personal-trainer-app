import { fireEvent, render, screen } from "@testing-library/react-native";
import { expect, jest, test } from "@jest/globals";
import { SignUpScreen } from "./SignUpScreen";

async function renderScreen() {
  const onBack = jest.fn();
  const onSignedUp = jest.fn();
  await render(<SignUpScreen onBack={onBack} onSignedUp={onSignedUp} />);
  return { onBack, onSignedUp };
}

async function fill(values: {
  name?: string;
  email?: string;
  password?: string;
  confirm?: string;
}) {
  const fields: [string, string | undefined][] = [
    ["Nome completo", values.name],
    ["E-mail", values.email],
    ["Senha", values.password],
    ["Confirmar senha", values.confirm],
  ];
  for (const [label, value] of fields) {
    if (value !== undefined) {
      await fireEvent.changeText(screen.getByLabelText(label), value);
    }
  }
}

async function submit() {
  await fireEvent.press(screen.getByRole("button", { name: "Criar conta" }));
}

test("valida os campos na ordem do formulário", async () => {
  await renderScreen();

  await submit();
  expect(screen.getByText("Erro: informe seu nome.")).toBeTruthy();

  await fill({ name: "Roberto Almeida", email: "roberto" });
  await submit();
  expect(screen.getByText("Erro: informe um e-mail válido.")).toBeTruthy();

  await fill({
    email: "roberto.almeida@gmail.com",
    password: "12345",
    confirm: "12345",
  });
  await submit();
  expect(
    screen.getByText("Erro: a senha deve ter pelo menos 6 caracteres."),
  ).toBeTruthy();

  await fill({ password: "segredo1", confirm: "segredo2" });
  await submit();
  expect(screen.getByText("Erro: as senhas não conferem.")).toBeTruthy();

  await fill({ email: "Aluno@Example.com", confirm: "segredo1" });
  await submit();
  expect(screen.getByText("Erro: o e-mail já está cadastrado.")).toBeTruthy();
});

test("limpa o erro quando o usuário volta a digitar", async () => {
  await renderScreen();
  await submit();
  expect(screen.getByText("Erro: informe seu nome.")).toBeTruthy();
  await fill({ name: "Roberto" });
  expect(screen.queryByText("Erro: informe seu nome.")).toBeNull();
});

test("cria a conta, avisa e só então segue para o Login", async () => {
  const { onSignedUp } = await renderScreen();
  await fill({
    name: "Roberto Almeida",
    email: "roberto.almeida@gmail.com",
    password: "segredo1",
    confirm: "segredo1",
  });
  await submit();

  expect(screen.getByText("Conta criada")).toBeTruthy();
  expect(onSignedUp).not.toHaveBeenCalled();

  await fireEvent.press(screen.getByRole("button", { name: "Entendi" }));
  expect(onSignedUp).toHaveBeenCalledTimes(1);
});

test("mostra e oculta a senha nos dois campos de senha", async () => {
  await renderScreen();
  expect(screen.getByLabelText("Senha").props.secureTextEntry).toBe(true);
  expect(screen.getByLabelText("Confirmar senha").props.secureTextEntry).toBe(
    true,
  );

  await fireEvent.press(screen.getByRole("button", { name: "Mostrar senha" }));
  expect(screen.getByLabelText("Senha").props.secureTextEntry).toBe(false);
  expect(screen.getByLabelText("Confirmar senha").props.secureTextEntry).toBe(
    false,
  );

  await fireEvent.press(screen.getByRole("button", { name: "Ocultar senha" }));
  expect(screen.getByLabelText("Senha").props.secureTextEntry).toBe(true);
});

test("a seta e o link 'Já tenho conta' voltam para o Login", async () => {
  const { onBack } = await renderScreen();
  await fireEvent.press(screen.getByRole("button", { name: "Voltar" }));
  await fireEvent.press(screen.getByRole("button", { name: "Já tenho conta" }));
  expect(onBack).toHaveBeenCalledTimes(2);
});
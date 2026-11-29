import { fireEvent, render, screen } from "@testing-library/react-native";
import { expect, test } from "@jest/globals";
import App from "./App";

async function signIn() {
  await render(<App />);
  await fireEvent.changeText(
    screen.getByLabelText("Digite seu e-mail"),
    "aluno@example.com",
  );
  await fireEvent.changeText(screen.getByLabelText("Senha"), "demonstracao");
  await fireEvent.press(screen.getByRole("button", { name: "Entrar" }));
}

test("a aba Treinos abre a tela de treinos e o detalhe, e volta à Home com o filtro preservado", async () => {
  await signIn();
  await fireEvent.press(screen.getByRole("tab", { name: "Peito" }));
  await fireEvent.press(screen.getByRole("tab", { name: "Treinos" }));

  expect(screen.getByRole("header", { name: "Treinos" })).toBeTruthy();
  expect(screen.queryByRole("tab", { name: "Inicio" })).toBeNull();

  await fireEvent.press(
    screen.getByRole("button", { name: "Ver Supino com halteres" }),
  );
  expect(
    screen.getByRole("header", { name: "Detalhe do treino" }),
  ).toBeTruthy();
  await fireEvent.press(screen.getByRole("button", { name: "Voltar" }));
  expect(screen.getByRole("header", { name: "Treinos" })).toBeTruthy();

  await fireEvent.press(screen.getByRole("button", { name: "Voltar" }));
  expect(screen.getByRole("tab", { name: "Inicio" })).toBeTruthy();
  expect(
    screen.getByRole("button", { name: "Ver Supino com halteres" }),
  ).toBeTruthy();
  expect(
    screen.queryByRole("button", { name: "Ver Puxada para costas" }),
  ).toBeNull();
});

test("a aba Chat continua mostrando o aviso de próxima etapa", async () => {
  await signIn();
  await fireEvent.press(screen.getByRole("tab", { name: "Chat" }));
  expect(
    screen.getByText(
      "O chat estará disponível em uma próxima etapa do aplicativo.",
    ),
  ).toBeTruthy();
});
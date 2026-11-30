import { fireEvent, render, screen } from "@testing-library/react-native";
import { beforeEach, expect, jest, test } from "@jest/globals";
import App from "./App";
import { pickLocalMedia } from "./src/frontend/media";

jest.mock("./src/frontend/media", () => ({
  pickLocalMedia: jest.fn(),
  mediaValidation: () => "",
}));

beforeEach(() => {
  jest.clearAllMocks();
});

async function openLogin(role = "Aluno") {
  await render(<App />);
  await fireEvent.press(await screen.findByRole("button", { name: role }));
  await fireEvent.press(screen.getByRole("button", { name: "Login" }));
}

async function signIn(role = "Aluno") {
  await openLogin(role);
  await fireEvent.changeText(
    screen.getByLabelText("Digite seu e-mail"),
    "aluno@example.com",
  );
  await fireEvent.changeText(screen.getByLabelText("Senha"), "demonstracao");
  await fireEvent.press(screen.getByRole("button", { name: "Entrar" }));
}

test("valida o login, alterna a senha e abre a navegação do aluno", async () => {
  await openLogin();
  await fireEvent.press(screen.getByRole("button", { name: "Entrar" }));
  expect(screen.getByText("Erro: informe um e-mail válido.")).toBeTruthy();
  await fireEvent.changeText(
    screen.getByLabelText("Digite seu e-mail"),
    "aluno@example.com",
  );
  await fireEvent.press(screen.getByRole("button", { name: "Entrar" }));
  expect(
    screen.getByText("Erro: senha inválida. Tente novamente"),
  ).toBeTruthy();
  await fireEvent.press(screen.getByRole("button", { name: "Mostrar senha" }));
  expect(screen.getByLabelText("Senha").props.secureTextEntry).toBe(false);
  await fireEvent.changeText(screen.getByLabelText("Senha"), "demonstracao");
  await fireEvent.press(screen.getByRole("button", { name: "Entrar" }));
  expect(screen.getByRole("tab", { name: "Treinos" })).toBeTruthy();
  expect(screen.queryByRole("tab", { name: "Alunos" })).toBeNull();
});

test("valida a confirmação no cadastro e usa o perfil criado na conta", async () => {
  await render(<App />);
  await fireEvent.press(await screen.findByRole("button", { name: "Aluno" }));
  await fireEvent.press(screen.getByRole("button", { name: "Cadastre-se" }));
  await fireEvent.changeText(screen.getByLabelText("Nome"), "Dyego");
  await fireEvent.changeText(
    screen.getByLabelText("E-mail"),
    "dyego@example.com",
  );
  await fireEvent.changeText(screen.getByLabelText("Senha"), "abcdef");
  await fireEvent.changeText(
    screen.getByLabelText("Confirmar Senha"),
    "abcdeg",
  );
  await fireEvent.press(screen.getByRole("button", { name: "Cria Conta" }));
  expect(screen.getByText("Senha errada. Digite novamente")).toBeTruthy();
  await fireEvent.changeText(
    screen.getByLabelText("Confirmar Senha"),
    "abcdef",
  );
  await fireEvent.press(screen.getByRole("button", { name: "Cria Conta" }));
  await fireEvent.press(screen.getByRole("button", { name: "Continuar" }));
  await fireEvent.press(screen.getByRole("tab", { name: "Conta" }));
  expect(screen.getByRole("header", { name: "Dyego" })).toBeTruthy();
});

test("abre treino, conclui um exercício e mantém o progresso ao voltar", async () => {
  await signIn();
  await fireEvent.press(screen.getByRole("tab", { name: "Treinos" }));
  await fireEvent.press(
    screen.getByRole("button", { name: "Começar Treino de peito" }),
  );
  await fireEvent.press(
    screen.getByRole("button", { name: "Abrir Supino Inclinado com Halteres" }),
  );
  await fireEvent.press(
    screen.getByRole("button", { name: "Concluir exercício" }),
  );
  expect(
    screen.getByRole("checkbox", {
      name: "Concluir Supino Inclinado com Halteres",
    }).props.accessibilityState.checked,
  ).toBe(true);
  expect(screen.getByText("4/6 concluídos")).toBeTruthy();
});

test("busca exercícios e altera os favoritos visíveis na conta", async () => {
  await signIn();
  await fireEvent.press(screen.getByRole("tab", { name: "Buscar" }));
  await fireEvent(screen.getByLabelText("Procure treinos"), "focus");
  await fireEvent.changeText(screen.getByLabelText("Procure treinos"), "peito");
  await fireEvent(screen.getByLabelText("Procure treinos"), "submitEditing");
  await fireEvent.press(screen.getByRole("button", { name: "Ver Peito" }));
  await fireEvent.press(
    screen.getByRole("button", { name: "Remover dos salvos" }),
  );
  await fireEvent.press(screen.getByRole("button", { name: "Voltar" }));
  await fireEvent.press(screen.getByRole("tab", { name: "Conta" }));
  expect(
    screen.queryByRole("button", {
      name: "Ver salvo Supino Inclinado com Halteres",
    }),
  ).toBeNull();
});

test("guarda mensagens locais sem simular uma resposta do servidor", async () => {
  await signIn();
  await fireEvent.press(screen.getByRole("tab", { name: "Chat" }));
  await fireEvent.changeText(
    screen.getByLabelText("Escreva sua mensagem"),
    "Treino concluído!",
  );
  await fireEvent.press(
    screen.getByRole("button", { name: "Enviar mensagem" }),
  );
  expect(screen.getByText("Treino concluído!")).toBeTruthy();
  expect(screen.getByLabelText("Escreva sua mensagem").props.value).toBe("");
});

test("instrutor cadastra um exercício no plano do aluno", async () => {
  await signIn("Admin");
  await fireEvent.press(screen.getByRole("tab", { name: "Alunos" }));
  await fireEvent.press(
    screen.getByRole("button", { name: "Abrir aluno Guest1235" }),
  );
  await fireEvent.press(
    screen.getByRole("button", { name: "Cadastrar treino +" }),
  );
  for (const [field, option] of [
    ["Exercício", "Supino Reto com Barra"],
    ["Séries", "3"],
    ["Repetições", "12"],
    ["Tempo", "5 Min"],
  ]) {
    await fireEvent.press(screen.getByRole("button", { name: field }));
    await fireEvent.press(screen.getByRole("button", { name: option }));
  }
  await fireEvent.press(screen.getByRole("button", { name: "Salvar treino" }));
  expect(screen.getByText("Supino Reto com Barra")).toBeTruthy();
});

test("instrutor publica um post local com arquivo selecionado", async () => {
  jest.mocked(pickLocalMedia).mockResolvedValue({
    uri: "file:///preview.jpg",
    name: "preview.jpg",
    size: 1000,
    mime: "image/jpeg",
  });
  await signIn("Admin");
  await fireEvent.press(screen.getByRole("tab", { name: "Add post" }));
  await fireEvent.press(
    screen.getByRole("button", { name: "Escolher arquivo" }),
  );
  await fireEvent.changeText(screen.getByLabelText("Titulo"), "Treino de hoje");
  await fireEvent.changeText(
    screen.getByLabelText("Descrição"),
    "Treino de peito da semana.",
  );
  await fireEvent.press(
    screen.getByRole("button", { name: "Treino Relacionado" }),
  );
  await fireEvent.press(
    screen.getByRole("button", { name: "Supino Inclinado com Halteres" }),
  );
  await fireEvent.press(screen.getByRole("button", { name: "Publicar" }));
  expect(screen.getByText("Publicado na prévia")).toBeTruthy();
  expect(pickLocalMedia).toHaveBeenCalledTimes(1);
});

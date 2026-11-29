import { fireEvent, render, screen } from "@testing-library/react-native";
import { afterEach, expect, jest, test } from "@jest/globals";
import { Linking } from "react-native";
import { videoUrl } from "../data/workoutDetails";
import { workouts } from "../data/workouts";
import { WorkoutsScreen } from "./WorkoutsScreen";

afterEach(() => {
  jest.restoreAllMocks();
});

async function renderScreen() {
  const onBack = jest.fn();
  await render(<WorkoutsScreen onBack={onBack} />);
  return onBack;
}

test("lista os treinos, filtra por categoria e mostra a aba Salvos vazia", async () => {
  const onBack = await renderScreen();
  expect(screen.getAllByRole("button", { name: /^Ver / })).toHaveLength(
    workouts.length,
  );

  await fireEvent.press(screen.getByRole("tab", { name: "Peito" }));
  expect(screen.getAllByRole("button", { name: /^Ver / })).toHaveLength(2);
  expect(
    screen.getByRole("button", { name: "Ver Supino com halteres" }),
  ).toBeTruthy();
  expect(
    screen.getByRole("button", { name: "Ver Treino de força" }),
  ).toBeTruthy();
  expect(
    screen.queryByRole("button", { name: "Ver Puxada para costas" }),
  ).toBeNull();

  await fireEvent.press(screen.getByRole("tab", { name: "Salvos" }));
  expect(screen.getByText("Você ainda não salvou nenhum treino.")).toBeTruthy();

  await fireEvent.press(screen.getByRole("button", { name: "Voltar" }));
  expect(onBack).toHaveBeenCalledTimes(1);
});

test("abre o detalhe com as dicas e volta para a lista", async () => {
  await renderScreen();
  await fireEvent.press(
    screen.getByRole("button", { name: "Ver Supino com halteres" }),
  );

  expect(
    screen.getByRole("header", { name: "Detalhe do treino" }),
  ).toBeTruthy();
  expect(
    screen.getByRole("header", { name: "Supino com halteres" }),
  ).toBeTruthy();
  expect(
    screen.getByRole("header", { name: "Dicas e instruções" }),
  ).toBeTruthy();
  expect(
    screen.getByText(
      "Desça os halteres de forma controlada até a altura do peito.",
    ),
  ).toBeTruthy();
  expect(
    screen.getByText(
      "Em caso de dor, interrompa o exercício e procure orientação profissional.",
    ),
  ).toBeTruthy();

  await fireEvent.press(screen.getByRole("button", { name: "Voltar" }));
  expect(screen.getByRole("header", { name: "Treinos" })).toBeTruthy();
  expect(screen.getAllByRole("button", { name: /^Ver / })).toHaveLength(
    workouts.length,
  );
});

test("salva e remove dos salvos, e a aba Salvos acompanha", async () => {
  await renderScreen();
  await fireEvent.press(
    screen.getByRole("button", { name: "Ver Rosca com barra" }),
  );
  await fireEvent.press(screen.getByRole("button", { name: "Salvar treino" }));
  expect(
    screen.getByRole("button", { name: "Remover dos salvos" }),
  ).toBeTruthy();

  await fireEvent.press(screen.getByRole("button", { name: "Voltar" }));
  expect(screen.getByText("Salvo")).toBeTruthy();

  await fireEvent.press(screen.getByRole("tab", { name: "Salvos" }));
  expect(screen.getAllByRole("button", { name: /^Ver / })).toHaveLength(1);
  expect(
    screen.getByRole("button", { name: "Ver Rosca com barra" }),
  ).toBeTruthy();

  await fireEvent.press(
    screen.getByRole("button", { name: "Ver Rosca com barra" }),
  );
  await fireEvent.press(
    screen.getByRole("button", { name: "Remover dos salvos" }),
  );
  await fireEvent.press(screen.getByRole("button", { name: "Voltar" }));
  expect(screen.getByText("Você ainda não salvou nenhum treino.")).toBeTruthy();
});

test("o botão de videoaula abre a busca no YouTube", async () => {
  const openURL = jest.spyOn(Linking, "openURL").mockResolvedValue(undefined);
  await renderScreen();
  await fireEvent.press(
    screen.getByRole("button", { name: "Ver Puxada para costas" }),
  );
  await fireEvent.press(
    screen.getByRole("button", { name: "Buscar videoaula no YouTube" }),
  );
  expect(openURL).toHaveBeenCalledWith(videoUrl(workouts[1]));
});

test("avisa quando não consegue abrir o vídeo", async () => {
  jest.spyOn(Linking, "openURL").mockRejectedValue(new Error("sem rede"));
  await renderScreen();
  await fireEvent.press(
    screen.getByRole("button", { name: "Ver Puxada para costas" }),
  );
  await fireEvent.press(
    screen.getByRole("button", { name: "Buscar videoaula no YouTube" }),
  );
  expect(
    await screen.findByText("Não foi possível abrir o vídeo"),
  ).toBeTruthy();
});
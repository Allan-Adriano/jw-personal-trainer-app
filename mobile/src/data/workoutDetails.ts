import { Workout } from "./workouts";

// Conteúdo de exemplo da tela de detalhe do treino. Enquanto o personal não
// cadastrar as orientações reais, o app usa estes textos, como já acontece com
// a lista de treinos.

export type WorkoutDetail = {
  tips: string[]; // dicas e instruções, na ordem em que aparecem
  videoSearch: string; // termo usado para buscar a videoaula no YouTube
};

// Usar Workout["id"] como chave faz o TypeScript avisar se algum treino
// da lista ficar sem detalhes.
export const workoutDetails: Record<Workout["id"], WorkoutDetail> = {
  "1": {
    videoSearch: "supino com halteres execução correta",
    tips: [
      "Deite no banco com os pés firmes no chão e as escápulas juntas.",
      "Desça os halteres de forma controlada até a altura do peito.",
      "Empurre para cima sem bater os halteres no topo.",
      "Escolha uma carga que permita manter a técnica em todas as repetições.",
    ],
  },
  "2": {
    videoSearch: "puxada para costas execução correta",
    tips: [
      "Segure a barra um pouco mais aberta que a largura dos ombros.",
      "Puxe a barra em direção ao peito, levando os cotovelos para baixo.",
      "Mantenha o tronco estável, sem balançar para ganhar impulso.",
      "Volte devagar, controlando o movimento.",
    ],
  },
  "3": {
    videoSearch: "rosca direta com barra execução correta",
    tips: [
      "Fique em pé, com os cotovelos próximos ao corpo.",
      "Suba a barra sem balançar o tronco.",
      "Controle a descida até estender os braços.",
      "Use uma carga que não force as costas.",
    ],
  },
  "4": {
    videoSearch: "cadeira extensora execução correta",
    tips: [
      "Ajuste o encosto para que os joelhos fiquem alinhados ao eixo do aparelho.",
      "Estenda as pernas sem bater os joelhos no final do movimento.",
      "Desça devagar, sem soltar o peso.",
      "Mantenha as costas apoiadas no encosto.",
    ],
  },
  "5": {
    videoSearch: "treino de força para iniciantes",
    tips: [
      "Faça um aquecimento leve antes de começar.",
      "Priorize a técnica antes de aumentar a carga.",
      "Respeite o descanso entre as séries.",
      "Aumente a carga aos poucos, seguindo a orientação do personal.",
    ],
  },
  "6": {
    videoSearch: "treino de pernas na academia",
    tips: [
      "Aqueça as articulações do quadril, dos joelhos e dos tornozelos.",
      "Mantenha os joelhos alinhados com a ponta dos pés.",
      "Controle a descida e suba com firmeza.",
      "Hidrate-se entre as séries.",
    ],
  },
  "7": {
    videoSearch: "treino de costas na academia",
    tips: [
      "Confira se o aparelho está ajustado ao seu corpo antes de começar.",
      "Siga a ordem dos exercícios indicada pelo personal.",
      "Respire de forma constante, sem prender o ar.",
      "Guarde os equipamentos depois de usar.",
    ],
  },
};

export const DETAILS_NOTE =
  "Conteúdo de exemplo. Será substituído pelas orientações do personal.";

export const SAFETY_NOTE =
  "Em caso de dor, interrompa o exercício e procure orientação profissional.";

// Abre a busca da videoaula no YouTube (os vídeos reais virão do personal).
export function videoUrl(workout: Workout) {
  const search = workoutDetails[workout.id].videoSearch;
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(search)}`;
}
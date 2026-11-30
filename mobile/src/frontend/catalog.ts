export type Role = "student" | "trainer";
export type Exercise = {
  id: string;
  title: string;
  category: string;
  image: number;
  description: string;
  sets: number;
  reps: number;
  minutes: number;
  weights: string[];
};
const chest =
  "Deitado em um banco inclinado, empurre os halteres do peito para cima até estender os braços e desça controlando o movimento.";
export const exercises: Exercise[] = [
  {
    id: "supino",
    title: "Supino Inclinado com Halteres",
    category: "Peito",
    image: require("../../assets/figma/5c0aa.png"),
    description: chest,
    sets: 3,
    reps: 12,
    minutes: 5,
    weights: ["5 - 10 Kg", "10 - 15 Kg", "20 - 35 Kg"],
  },
  {
    id: "voador",
    title: "Voador na Polia",
    category: "Peito",
    image: require("../../assets/figma/c1a6d.png"),
    description:
      "Em pé entre as polias, aproxime os braços à frente do peito, mantendo os cotovelos levemente flexionados. Retorne de forma controlada.",
    sets: 3,
    reps: 12,
    minutes: 5,
    weights: ["5 - 10 Kg", "10 - 15 Kg", "20 - 35 Kg"],
  },
  {
    id: "barra",
    title: "Supino Reto com Barra",
    category: "Peito",
    image: require("../../assets/figma/05725.png"),
    description:
      "Deite no banco com os pés apoiados no chão. Desça a barra até o peito e empurre para cima, com acompanhamento do personal.",
    sets: 3,
    reps: 12,
    minutes: 5,
    weights: ["5 - 10 Kg", "10 - 15 Kg", "20 - 35 Kg"],
  },
  {
    id: "crossover",
    title: "Crossover (Polia Alta)",
    category: "Peito",
    image: require("../../assets/figma/4f81c.png"),
    description:
      "Mantenha o tronco estável e aproxime as mãos à frente do corpo. Controle a volta sem perder a postura.",
    sets: 3,
    reps: 12,
    minutes: 5,
    weights: ["5 - 10 Kg", "10 - 15 Kg", "20 - 35 Kg"],
  },
  {
    id: "crucifixo",
    title: "Crucifixo Reto na Máquina",
    category: "Peito",
    image: require("../../assets/figma/3369e.png"),
    description:
      "Ajuste o banco e mantenha as costas apoiadas. Aproxime os braços à frente do peito e retorne lentamente.",
    sets: 3,
    reps: 12,
    minutes: 5,
    weights: ["5 - 10 Kg", "10 - 15 Kg", "20 - 35 Kg"],
  },
  {
    id: "flexao",
    title: "Flexão de Braço",
    category: "Peito",
    image: require("../../assets/figma/41534.png"),
    description:
      "Apoie as mãos no chão, mantenha o corpo alinhado e flexione os cotovelos. Empurre o chão para voltar à posição inicial.",
    sets: 3,
    reps: 12,
    minutes: 5,
    weights: ["Corporal", "Corporal", "Corporal"],
  },
  {
    id: "pulley",
    title: "Pulley alto",
    category: "Costas",
    image: require("../../assets/figma/20eee.png"),
    description:
      "Sentado na máquina com os joelhos travados, segure a barra com as mãos afastadas. Puxe a barra em direção à parte superior do peito, trazendo os cotovelos para baixo, e retorne controlando a subida.",
    sets: 3,
    reps: 12,
    minutes: 5,
    weights: ["5 - 10 Kg", "10 - 15 Kg", "20 - 35 Kg"],
  },
  {
    id: "puxada",
    title: "Puxada para costas",
    category: "Costas",
    image: require("../../assets/figma/d94a7.png"),
    description:
      "Com o tronco estável, puxe a barra em direção ao peito e retorne lentamente, evitando movimentos bruscos.",
    sets: 3,
    reps: 12,
    minutes: 5,
    weights: ["5 - 10 Kg", "10 - 15 Kg", "20 - 35 Kg"],
  },
  {
    id: "agachamento",
    title: "Agachamento",
    category: "Pernas",
    image: require("../../assets/figma/fe38e.png"),
    description:
      "Mantenha os pés apoiados e o tronco estável. Flexione os joelhos e quadris, e retorne com controle e orientação do personal.",
    sets: 3,
    reps: 12,
    minutes: 5,
    weights: ["5 - 10 Kg", "10 - 15 Kg", "20 - 35 Kg"],
  },
  {
    id: "rosca",
    title: "Rosca alternada",
    category: "Bíceps",
    description:
      "Em pé, mantenha os cotovelos próximos ao tronco e flexione um braço por vez com controle.",
    sets: 3,
    reps: 12,
    minutes: 5,
    weights: ["5 - 10 Kg", "10 - 15 Kg", "20 - 35 Kg"],
    image: require("../../assets/figma/8e7d1.png"),
  },
  {
    id: "ombro",
    title: "Desenvolvimento de ombro",
    category: "Ombro",
    description:
      "Sentado com o tronco apoiado, empurre os halteres acima da cabeça e retorne com controle.",
    sets: 3,
    reps: 12,
    minutes: 5,
    weights: ["5 - 10 Kg", "10 - 15 Kg", "20 - 35 Kg"],
    image: require("../../assets/figma/8be55.png"),
  },
  {
    id: "gluteo",
    title: "Treino de glúteos",
    category: "Pernas",
    description:
      "Execute os movimentos de quadril com amplitude e carga orientadas pelo seu personal.",
    sets: 3,
    reps: 12,
    minutes: 5,
    weights: ["5 - 10 Kg", "10 - 15 Kg", "20 - 35 Kg"],
    image: require("../../assets/figma/afbec.png"),
  },
  {
    id: "abdomen",
    title: "Abdominal",
    category: "Abdômen",
    description:
      "Deitado com joelhos flexionados, contraia o abdômen para elevar suavemente o tronco e retorne.",
    sets: 3,
    reps: 12,
    minutes: 5,
    weights: ["5 - 10 Kg", "10 - 15 Kg", "20 - 35 Kg"],
    image: require("../../assets/figma/0b7aa.png"),
  },
  {
    id: "elastico",
    title: "Treino em casa com elástico",
    category: "Em casa",
    description:
      "Com o elástico firme, execute o movimento sem soltar a tensão e mantenha o tronco estável.",
    sets: 3,
    reps: 12,
    minutes: 5,
    weights: ["5 - 10 Kg", "10 - 15 Kg", "20 - 35 Kg"],
    image: require("../../assets/figma/e3592.png"),
  },
  {
    id: "extensora",
    title: "Cadeira extensora",
    category: "Pernas",
    description:
      "Sentado, mantenha as costas apoiadas e estenda os joelhos sem impulso. Retorne com controle.",
    sets: 3,
    reps: 12,
    minutes: 5,
    weights: ["5 - 10 Kg", "10 - 15 Kg", "20 - 35 Kg"],
    image: require("../../assets/workout-4.png"),
  },
  {
    id: "triceps",
    title: "Tríceps na polia",
    category: "Tríceps",
    description:
      "Mantenha os cotovelos junto ao corpo, estenda os braços e retorne sem mover os ombros.",
    sets: 3,
    reps: 12,
    minutes: 5,
    weights: ["5 - 10 Kg", "10 - 15 Kg", "20 - 35 Kg"],
    image: require("../../assets/figma/c1a6d.png"),
  },
];
export const workoutPlans = [
  {
    id: "peito",
    title: "Treino de peito",
    duration: "1h",
    image: exercises[0].image,
    exerciseIds: [
      "supino",
      "voador",
      "barra",
      "crossover",
      "crucifixo",
      "flexao",
    ],
  },
  {
    id: "costas",
    title: "Treino de costas",
    duration: "1h",
    image: exercises[7].image,
    exerciseIds: ["pulley", "puxada", "pulley", "puxada", "pulley", "puxada"],
  },
  {
    id: "pernas",
    title: "Treino de perna",
    duration: "2h",
    image: exercises[8].image,
    exerciseIds: [
      "agachamento",
      "agachamento",
      "agachamento",
      "agachamento",
      "agachamento",
      "agachamento",
    ],
  },
];
export const discoverTiles = [
  {
    id: "supino",
    label: "Peito",
    image: require("../../assets/workout-1.png"),
    height: 354,
  },
  {
    id: "ombro",
    label: "Ombro",
    image: require("../../assets/figma/8be55.png"),
    height: 126,
  },
  {
    id: "pulley",
    label: "Costas",
    image: require("../../assets/figma/ae631.png"),
    height: 320,
  },
  {
    id: "gluteo",
    label: "Perna (ênfase em glúteos)",
    image: require("../../assets/figma/afbec.png"),
    height: 264,
  },
  {
    id: "abdomen",
    label: "Abdômen",
    image: require("../../assets/figma/0b7aa.png"),
    height: 300,
  },
  {
    id: "elastico",
    label: "Em casa",
    image: require("../../assets/figma/e3592.png"),
    height: 280,
  },
];
export const byId = (id: string) =>
  exercises.find((e) => e.id === id) ?? exercises[0];
export const normalize = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR")
    .trim();

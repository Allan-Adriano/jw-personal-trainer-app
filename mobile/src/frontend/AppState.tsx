import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { NativeModules, Platform } from "react-native";
import { Role } from "./catalog";
export type Profile = {
  name: string;
  email: string;
  phone: string;
  birth: string;
  handle: string;
};
export type Student = {
  id: string;
  name: string;
  image: string;
  email: string;
};
export type Assignment = {
  id: string;
  exerciseId: string;
  sets: number;
  reps: number;
  minutes: number;
  note: string;
  studentId: string;
  week: number;
  day: number;
  done: boolean;
};
export type Post = {
  id: string;
  title: string;
  description: string;
  exerciseId: string;
  format: "post" | "exercise";
  uri?: string;
  videoUrl?: string;
  weights?: string[];
  mediaType?: string;
};
export type Message = {
  id: string;
  text: string;
  own: boolean;
  time: string;
};
export type PreviewState = {
  version: 1;
  profiles: Record<Role, Profile>;
  saved: string[];
  completed: string[];
  preferences: Record<string, boolean>;
  students: Student[];
  assignments: Assignment[];
  posts: Post[];
  availability: { days: boolean[]; start: string; end: string };
  messages: Message[];
  history: string[];
  challenges: string[];
};
const initial: PreviewState = {
  version: 1,
  profiles: {
    student: {
      name: "Guest",
      email: "guest@exemplo.com",
      phone: "+55 940228922",
      birth: "",
      handle: "@guest021391",
    },
    trainer: {
      name: "Ademir",
      email: "ademir@exemplo.com",
      phone: "",
      birth: "",
      handle: "@ademirjhonwilson",
    },
  },
  saved: ["supino", "pulley", "rosca"],
  completed: ["peito:crossover:3", "peito:crucifixo:4", "peito:flexao:5"],
  preferences: {
    push: true,
    email: false,
    biometrics: false,
    privacy: false,
    backup: true,
    offline: true,
    dark: true,
  },
  students: [
    {
      id: "guest",
      name: "Guest1235",
      image: "f65ae",
      email: "guest@exemplo.com",
    },
    {
      id: "camila",
      name: "Camila",
      image: "ded1e",
      email: "camila@exemplo.com",
    },
    {
      id: "algust",
      name: "Algust",
      image: "77c25",
      email: "algust@exemplo.com",
    },
  ],
  assignments: [
    {
      id: "initial-1",
      exerciseId: "supino",
      sets: 3,
      reps: 12,
      minutes: 5,
      note: "",
      studentId: "guest",
      week: 3,
      day: 0,
      done: false,
    },
  ],
  posts: [],
  availability: {
    days: [true, true, true, true, true, false, false],
    start: "08:00",
    end: "18:00",
  },
  messages: [],
  history: ["Treino de triceps"],
  challenges: [],
};
type Context = {
  data: PreviewState;
  update: React.Dispatch<React.SetStateAction<PreviewState>>;
  role: Role;
  setRole: (r: Role) => void;
  toggleSave: (id: string) => void;
  reset: () => void;
};
const StateContext = createContext<Context | null>(null);
export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [data, update] = useState<PreviewState>(initial);
  const [role, setRole] = useState<Role>("student");
  const hydrated = useRef(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const text =
          Platform.OS === "web"
            ? globalThis.localStorage?.getItem("jw-front-preview")
            : await NativeModules.JWPreview?.readState();
        if (text) {
          const saved = JSON.parse(text);
          if (saved.version === 1 && mounted)
            update({
              ...initial,
              ...saved,
              profiles: { ...initial.profiles, ...saved.profiles },
            });
        }
      } catch {
        /* Um estado antigo ou incompleto não impede abrir a prévia. */
      } finally {
        if (mounted) {
          hydrated.current = true;
          setReady(true);
        }
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);
  useEffect(() => {
    if (!hydrated.current) return;
    const timer = setTimeout(() => {
      const text = JSON.stringify(data);
      if (Platform.OS === "web") {
        try {
          globalThis.localStorage?.setItem("jw-front-preview", text);
        } catch {}
      } else NativeModules.JWPreview?.writeState(text).catch(() => {});
    }, 250);
    return () => clearTimeout(timer);
  }, [data]);
  const toggleSave = (id: string) =>
    update((s) => ({
      ...s,
      saved: s.saved.includes(id)
        ? s.saved.filter((v) => v !== id)
        : [...s.saved, id],
    }));
  return (
    <StateContext.Provider
      value={{
        data,
        update,
        role,
        setRole,
        toggleSave,
        reset: () => update(initial),
      }}
    >
      {ready ? children : null}
    </StateContext.Provider>
  );
}
export function useAppState() {
  const value = useContext(StateContext);
  if (!value) throw Error("AppStateProvider ausente");
  return value;
}

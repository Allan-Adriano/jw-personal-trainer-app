import { useEffect, useState } from "react";
import { ActivityIndicator, BackHandler, StyleSheet, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useFonts } from "expo-font";
import { Poppins_400Regular } from "@expo-google-fonts/poppins/400Regular";
import { Poppins_600SemiBold } from "@expo-google-fonts/poppins/600SemiBold";
import { Montserrat_400Regular } from "@expo-google-fonts/montserrat/400Regular";
import { Montserrat_500Medium } from "@expo-google-fonts/montserrat/500Medium";
import { Montserrat_700Bold } from "@expo-google-fonts/montserrat/700Bold";
import { Inter_400Regular } from "@expo-google-fonts/inter/400Regular";
import { Inter_600SemiBold } from "@expo-google-fonts/inter/600SemiBold";
import { Inter_700Bold } from "@expo-google-fonts/inter/700Bold";
import { AndadaPro_400Regular } from "@expo-google-fonts/andada-pro/400Regular";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AppStateProvider, useAppState } from "./src/frontend/AppState";
import { BottomNavigation, MainTab } from "./src/frontend/BottomNavigation";
import { Notice } from "./src/components/Notice";
import { WelcomeScreen } from "./src/frontend/WelcomeScreen";
import { LoginScreen } from "./src/screens/LoginScreen";
import { RegisterScreen } from "./src/frontend/RegisterScreen";
import { RecoveryScreen } from "./src/frontend/RecoveryScreen";
import { HomeScreen } from "./src/screens/HomeScreen";
import { TrainingScreen, PlanScreen } from "./src/frontend/TrainingScreen";
import { ExerciseScreen } from "./src/frontend/ExerciseScreen";
import { SearchScreen } from "./src/frontend/SearchScreen";
import {
  ProfileScreen,
  AccountDestination,
} from "./src/frontend/ProfileScreen";
import {
  EditProfileScreen,
  ProgressScreen,
  ChallengesScreen,
  SettingsScreen,
  HelpScreen,
} from "./src/frontend/AccountScreens";
import { ChatScreen } from "./src/frontend/ChatScreen";
import {
  StudentsScreen,
  StudentPlanScreen,
} from "./src/frontend/StudentsScreen";
import { PlanEditorScreen } from "./src/frontend/PlanEditorScreen";
import { PublishScreen } from "./src/frontend/PublishScreen";
import { AppointmentsScreen } from "./src/screens/AppointmentsScreen";
import {
  TrainerScheduleScreen,
  FinanceScreen,
} from "./src/frontend/TrainerScreens";
type Route = {
  name:
    | "plan"
    | "exercise"
    | "edit"
    | "progress"
    | "challenges"
    | "settings"
    | "help"
    | "appointments"
    | "studentPlan"
    | "planEditor"
    | "availability"
    | "finance";
  id?: string;
  completionId?: string;
  studentId?: string;
  week?: number;
  day?: number;
  assignmentId?: string;
};
type Auth = "roles" | "welcome" | "login" | "register" | "recovery";
function Application() {
  const { role, setRole, update } = useAppState();
  const [auth, setAuth] = useState<Auth>("roles");
  const [session, setSession] = useState(false);
  const [tab, setTab] = useState<MainTab>("home");
  const [stack, setStack] = useState<Route[]>([]);
  const [notice, setNotice] = useState<{
    title: string;
    message: string;
  } | null>(null);
  const route = stack.at(-1);
  const push = (r: Route) => setStack((s) => [...s, r]);
  const back = () => setStack((s) => s.slice(0, -1));
  function changeTab(value: MainTab) {
    setStack([]);
    setTab(value);
  }
  function signOut() {
    setSession(false);
    setAuth("roles");
    setStack([]);
    setTab("home");
  }
  function openAccount(destination: AccountDestination) {
    if (destination === "plans") {
      changeTab(role === "trainer" ? "students" : "workouts");
      return;
    }
    if (destination === "students") {
      changeTab("students");
      return;
    }
    push({ name: destination });
  }
  useEffect(() => {
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      if (notice) {
        setNotice(null);
        return true;
      }
      if (!session && auth !== "roles") {
        setAuth(
          auth === "welcome"
            ? "roles"
            : auth === "recovery"
              ? "login"
              : "welcome",
        );
        return true;
      }
      if (stack.length) {
        back();
        return true;
      }
      if (session && tab !== "home") {
        setTab("home");
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [notice, session, auth, stack.length, tab]);
  const openExercise = (id: string, completionId?: string) =>
    push({ name: "exercise", id, completionId });
  const dark =
    !session ||
    (!!route &&
      [
        "exercise",
        "plan",
        "edit",
        "progress",
        "challenges",
        "settings",
        "help",
      ].includes(route.name)) ||
    (!route && tab === "workouts");
  let content;
  if (!session) {
    if (auth === "roles" || auth === "welcome")
      content = (
        <WelcomeScreen
          mode={auth}
          onRole={(r) => {
            setRole(r);
            setAuth("welcome");
          }}
          onBack={() => setAuth("roles")}
          onLogin={() => setAuth("login")}
          onRegister={() => setAuth("register")}
          onGoogle={() =>
            setNotice({
              title: "Entrar com Google",
              message:
                "O acesso com Google depende da integração de autenticação. Para testar esta prévia do front, use Login com um e-mail válido e uma senha preenchida.",
            })
          }
        />
      );
    else if (auth === "login")
      content = (
        <LoginScreen
          onBack={() => setAuth("welcome")}
          onRecovery={() => setAuth("recovery")}
          onEnterDemo={(email) => {
            update((s) => ({
              ...s,
              profiles: {
                ...s.profiles,
                [role]: { ...s.profiles[role], email },
              },
            }));
            setSession(true);
          }}
        />
      );
    else if (auth === "register")
      content = (
        <RegisterScreen
          onBack={() => setAuth("welcome")}
          onRegistered={(name, email) => {
            update((s) => ({
              ...s,
              profiles: {
                ...s.profiles,
                [role]: { ...s.profiles[role], name, email },
              },
            }));
            setSession(true);
          }}
        />
      );
    else content = <RecoveryScreen onBack={() => setAuth("login")} />;
  } else if (route) {
    switch (route.name) {
      case "exercise":
        content = (
          <ExerciseScreen
            id={route.id!}
            completionId={route.completionId}
            onBack={back}
          />
        );
        break;
      case "plan":
        content = (
          <PlanScreen id={route.id!} onBack={back} onExercise={openExercise} />
        );
        break;
      case "edit":
        content = <EditProfileScreen onBack={back} />;
        break;
      case "progress":
        content = <ProgressScreen onBack={back} />;
        break;
      case "challenges":
        content = <ChallengesScreen onBack={back} />;
        break;
      case "settings":
        content = <SettingsScreen onBack={back} />;
        break;
      case "help":
        content = <HelpScreen onBack={back} />;
        break;
      case "appointments":
        content = <AppointmentsScreen onBack={back} />;
        break;
      case "studentPlan":
        content = (
          <StudentPlanScreen
            studentId={route.studentId!}
            onBack={back}
            onCreate={(week, day, assignmentId) =>
              push({
                name: "planEditor",
                studentId: route.studentId,
                week,
                day,
                assignmentId,
              })
            }
          />
        );
        break;
      case "planEditor":
        content = (
          <PlanEditorScreen
            studentId={route.studentId!}
            week={route.week!}
            day={route.day!}
            assignmentId={route.assignmentId}
            onBack={back}
          />
        );
        break;
      case "availability":
        content = <TrainerScheduleScreen onBack={back} />;
        break;
      case "finance":
        content = <FinanceScreen onBack={back} />;
        break;
    }
  } else
    switch (tab) {
      case "home":
        content = <HomeScreen onExercise={openExercise} />;
        break;
      case "workouts":
        content = (
          <TrainingScreen
            onPlan={(id) => push({ name: "plan", id })}
            onAppointments={() => push({ name: "appointments" })}
          />
        );
        break;
      case "search":
        content = <SearchScreen onExercise={openExercise} />;
        break;
      case "profile":
        content = (
          <ProfileScreen
            onOpen={openAccount}
            onSearch={() => changeTab("search")}
            onExercise={openExercise}
            onSignOut={signOut}
          />
        );
        break;
      case "chat":
        content = <ChatScreen />;
        break;
      case "students":
        content = (
          <StudentsScreen
            onStudent={(studentId) => push({ name: "studentPlan", studentId })}
            onSettings={() => push({ name: "availability" })}
          />
        );
        break;
      case "publish":
        content = <PublishScreen />;
        break;
    }
  const navigation =
    session &&
    (!route || ["plan", "studentPlan", "planEditor"].includes(route.name));
  return (
    <View style={styles.canvas}>
      <StatusBar style={dark ? "light" : "dark"} />
      <View style={{ flex: 1 }}>{content}</View>
      {navigation && (
        <BottomNavigation active={tab} role={role} onChange={changeTab} />
      )}
      {notice ? <Notice {...notice} onClose={() => setNotice(null)} /> : null}
    </View>
  );
}
export default function App() {
  const [loaded, error] = useFonts({
    Poppins_400Regular,
    Poppins_600SemiBold,
    Montserrat_400Regular,
    Montserrat_500Medium,
    Montserrat_700Bold,
    Inter_400Regular,
    Inter_600SemiBold,
    Inter_700Bold,
    AndadaPro_400Regular,
  });
  return (
    <SafeAreaProvider>
      {!loaded && !error ? (
        <ActivityIndicator
          accessibilityLabel="Carregando aplicativo"
          style={{ flex: 1 }}
        />
      ) : (
        <AppStateProvider>
          <Application />
        </AppStateProvider>
      )}
    </SafeAreaProvider>
  );
}
const styles = StyleSheet.create({
  canvas: {
    flex: 1,
    width: "100%",
    maxWidth: 430,
    alignSelf: "center",
    backgroundColor: "#fff",
  },
});

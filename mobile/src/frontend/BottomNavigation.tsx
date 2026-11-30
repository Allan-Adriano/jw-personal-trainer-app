import { Pressable, Text, View } from "react-native";
import { Image } from "expo-image";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Role } from "./catalog";
import { Asset, palette } from "./UI";
export type MainTab =
  | "home"
  | "workouts"
  | "search"
  | "chat"
  | "profile"
  | "students"
  | "publish";
export function BottomNavigation({
  active,
  onChange,
  role,
}: {
  active: MainTab;
  onChange: (tab: MainTab) => void;
  role: Role;
}) {
  const insets = useSafeAreaInsets();
  const tabs: {
    id: MainTab;
    label: string;
    icon: string;
  }[] =
    role === "trainer"
      ? [
          { id: "home", label: "Inicio", icon: "12801" },
          { id: "students", label: "Alunos", icon: "02692" },
          { id: "publish", label: "Add post", icon: "da860" },
          { id: "chat", label: "Chat", icon: "chat" },
          { id: "profile", label: "Conta", icon: "9253e" },
        ]
      : [
          { id: "home", label: "Inicio", icon: "12801" },
          { id: "workouts", label: "Treinos", icon: "afb4a" },
          { id: "search", label: "Buscar", icon: "98f05" },
          { id: "chat", label: "Chat", icon: "chat" },
          { id: "profile", label: "Conta", icon: "9253e" },
        ];
  return (
    <View
      style={{
        backgroundColor: palette.nav,
        borderTopLeftRadius: 13,
        borderTopRightRadius: 13,
        paddingTop: 8,
        paddingBottom: Math.max(insets.bottom, 9),
        paddingHorizontal: 49,
        flexDirection: "row",
        justifyContent: "space-between",
        minHeight: 74,
      }}
    >
      {tabs.map((t) => (
        <Pressable
          key={t.id}
          accessibilityRole="tab"
          accessibilityLabel={t.label}
          accessibilityState={{ selected: active === t.id }}
          onPress={() => onChange(t.id)}
          style={({ pressed }) => ({
            height: 57,
            flex: 1,
            maxWidth: 67,
            borderRadius: 8,
            alignItems: "center",
            paddingTop: 7,
            backgroundColor: active === t.id ? palette.selected : "transparent",
            opacity: pressed ? 0.6 : 1,
          })}
        >
          <View
            style={{
              height: 27,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {t.icon === "chat" ? (
              <Image
                source={require("../../assets/chat.png")}
                style={{ width: 26, height: 26 }}
              />
            ) : (
              <Asset name={t.icon} />
            )}
          </View>
          <Text
            style={{
              fontFamily:
                t.id === "home" || t.id === "profile"
                  ? "Inter_400Regular"
                  : "Poppins_400Regular",
              fontSize: 13,
              lineHeight: 19,
              color: "#fff",
            }}
          >
            {t.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

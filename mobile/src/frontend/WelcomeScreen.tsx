import { Image } from "expo-image";
import { BlurView } from "expo-blur";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Role } from "./catalog";
import { Back } from "./UI";
function GlassButton({
  title,
  onPress,
}: {
  title: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, { opacity: pressed ? 0.7 : 1 }]}
    >
      <BlurView tint="light" intensity={16} style={StyleSheet.absoluteFill} />
      <Text style={styles.buttonText}>{title}</Text>
    </Pressable>
  );
}
export function WelcomeScreen({
  mode,
  onRole,
  onLogin,
  onRegister,
  onGoogle,
  onBack,
}: {
  mode: "roles" | "welcome";
  onRole: (role: Role) => void;
  onLogin: () => void;
  onRegister: () => void;
  onGoogle: () => void;
  onBack: () => void;
}) {
  const { height, width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const s = Math.min(width, 430) / 430;
  return (
    <View style={styles.screen}>
      <Image
        source={require("../../assets/figma/66978.png")}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
      />
      {mode === "welcome" && (
        <View
          style={{
            position: "absolute",
            top: Math.max(insets.top, 60 * s) + 12,
            left: 18,
          }}
        >
          <Back onPress={onBack} dark />
        </View>
      )}
      <Image
        accessibilityLabel="JW Personal Trainer"
        source={require("../../assets/figma/3df30.png")}
        style={{
          position: "absolute",
          width: 414 * s,
          height: 424 * s,
          top: height * 0.168,
          left: 8 * s,
        }}
        contentFit="contain"
      />
      <View
        style={{
          position: "absolute",
          left: 76 * s,
          right: 76 * s,
          top: height * (mode === "roles" ? 0.703 : 0.65),
          gap: 24 * s,
        }}
      >
        {mode === "roles" ? (
          <>
            <GlassButton title="Aluno" onPress={() => onRole("student")} />
            <GlassButton title="Admin" onPress={() => onRole("trainer")} />
          </>
        ) : (
          <>
            <GlassButton title="Login" onPress={onLogin} />
            <GlassButton title="Cadastre-se" onPress={onRegister} />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Sign in with Google"
              onPress={onGoogle}
              style={styles.google}
            >
              <Image
                source={require("../../assets/figma/fde92.png")}
                style={{ width: 31, height: 31 }}
              />
              <Text
                style={{
                  fontSize: 19,
                  color: "#000",
                  fontFamily: "Inter_400Regular",
                }}
              >
                Sign in with Google
              </Text>
            </Pressable>
          </>
        )}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#161616" },
  button: {
    height: 49,
    borderRadius: 100,
    borderWidth: 0.6,
    borderColor: "#8a8a8a",
    backgroundColor: "#ffffff15",
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    fontFamily: "AndadaPro_400Regular",
    fontSize: 23,
    color: "#fff",
  },
  google: {
    height: 49,
    borderRadius: 100,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 20,
  },
});

import { useState } from "react";
import { Image } from "expo-image";
import { BlurView } from "expo-blur";
import {
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Back } from "./UI";
export function RegisterScreen({
  onBack,
  onRegistered,
}: {
  onBack: () => void;
  onRegistered: (name: string, email: string) => void;
}) {
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [visible, setVisible] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [error, setError] = useState("");
  const [terms, setTerms] = useState(false);
  const [success, setSuccess] = useState(false);
  function submit() {
    if (!name.trim()) return setError("Informe seu nome.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      return setError("Informe um e-mail válido.");
    if (password.length < 6)
      return setError("Use uma senha com pelo menos 6 caracteres.");
    if (password !== confirmation)
      return setError("Senha errada. Digite novamente");
    Keyboard.dismiss();
    setError("");
    setPassword("");
    setConfirmation("");
    setSuccess(true);
  }
  const input = (
    label: string,
    value: string,
    onChangeText: (s: string) => void,
    secret = false,
    show = false,
    onToggle?: () => void,
  ) => (
    <View style={styles.group}>
      <Text style={styles.label}>{label}</Text>
      <View
        style={[
          styles.shell,
          error.includes("Senha") &&
            label === "Confirmar Senha" && { borderColor: "#ff0000" },
        ]}
      >
        <BlurView tint="light" intensity={12} style={StyleSheet.absoluteFill} />
        <TextInput
          accessibilityLabel={label}
          value={value}
          onChangeText={(v) => {
            onChangeText(v);
            setError("");
          }}
          style={[styles.input, { paddingRight: secret ? 50 : 16 }]}
          secureTextEntry={secret && !show}
          keyboardType={label === "E-mail" ? "email-address" : "default"}
          autoCapitalize={label === "E-mail" ? "none" : "words"}
          autoCorrect={false}
          textContentType={
            secret
              ? "newPassword"
              : label === "E-mail"
                ? "emailAddress"
                : "name"
          }
        />
        {secret && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${show ? "Ocultar" : "Mostrar"} ${label.toLowerCase()}`}
            onPress={onToggle}
            style={styles.eye}
          >
            <Image
              source={require("../../assets/eye-off.svg")}
              style={{ width: 33, height: 27 }}
            />
          </Pressable>
        )}
      </View>
    </View>
  );
  return (
    <View style={{ flex: 1, backgroundColor: "#191919" }}>
      <Image
        source={require("../../assets/figma/66978.png")}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
      />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={{ minHeight: height, paddingBottom: 40 }}
          keyboardShouldPersistTaps="handled"
        >
          <View
            style={{
              paddingTop: Math.max(insets.top, 60) + 12,
              paddingLeft: 16,
            }}
          >
            <Back onPress={onBack} dark />
          </View>
          <View style={styles.card}>
            {input("Nome", name, setName)}
            {input("E-mail", email, setEmail)}
            {input("Senha", password, setPassword, true, visible, () =>
              setVisible(!visible),
            )}
            {input(
              "Confirmar Senha",
              confirmation,
              setConfirmation,
              true,
              confirmVisible,
              () => setConfirmVisible(!confirmVisible),
            )}
            {!!error && (
              <Text accessibilityRole="alert" style={styles.error}>
                {error}
              </Text>
            )}
            <Text style={styles.terms}>
              Ao se cadastrar, você concorda com os nossos
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => setTerms(true)}
            >
              <Text
                style={[
                  styles.terms,
                  {
                    textDecorationLine: "underline",
                    fontFamily: "Poppins_600SemiBold",
                  },
                ]}
              >
                Termos de Uso e Política de Privacidade
              </Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={submit}
              style={styles.submit}
            >
              <Text
                style={{ fontFamily: "AndadaPro_400Regular", fontSize: 20 }}
              >
                Cria Conta
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      <Modal
        visible={success || terms}
        transparent
        animationType="fade"
        onRequestClose={() => {
          if (success) onRegistered(name.trim(), email.trim());
          else setTerms(false);
        }}
      >
        <View style={styles.overlay}>
          <View style={styles.dialog}>
            <Text style={styles.dialogTitle}>
              {success
                ? "Conta criada com Sucesso!"
                : "Termos de Uso e Privacidade"}
            </Text>
            <Text style={styles.dialogText}>
              {success
                ? "Bem-vindo ao JW trainer! Seu perfil de demonstração foi criado neste aparelho."
                : "Esta versão é uma prévia do front. Os dados são salvos apenas neste aparelho. Não há criação de conta no servidor, envio de mensagens, contratação de plano ou sincronização na nuvem. Você pode apagar os dados locais nas configurações."}
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                if (success) onRegistered(name.trim(), email.trim());
                else setTerms(false);
              }}
              style={styles.confirm}
            >
              <Text style={{ color: "#fff", fontFamily: "Poppins_400Regular" }}>
                {success ? "Continuar" : "Entendi"}
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}
const styles = StyleSheet.create({
  card: {
    marginHorizontal: 7,
    marginTop: 30,
    borderRadius: 30,
    backgroundColor: "#ffffff12",
    paddingHorizontal: 12,
    paddingTop: 40,
    paddingBottom: 100,
  },
  group: { marginBottom: 20 },
  label: {
    fontFamily: "Poppins_400Regular",
    fontSize: 22,
    color: "#fff",
    marginLeft: 14,
    marginBottom: 4,
  },
  shell: {
    borderRadius: 100,
    borderWidth: 0.7,
    borderColor: "#aaaaaa",
    overflow: "hidden",
    height: 44,
    backgroundColor: "#ffffff12",
  },
  input: {
    fontFamily: "Poppins_400Regular",
    fontSize: 20,
    color: "#fff",
    paddingHorizontal: 20,
    paddingVertical: 3,
    height: 44,
  },
  eye: { position: "absolute", right: 14, top: 7 },
  terms: {
    textAlign: "center",
    fontFamily: "Poppins_400Regular",
    fontSize: 14,
    color: "#fff",
  },
  submit: {
    marginTop: 28,
    alignSelf: "center",
    width: "72%",
    height: 46,
    borderRadius: 100,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  error: {
    color: "#ff3333",
    fontFamily: "Poppins_400Regular",
    marginBottom: 10,
    marginLeft: 12,
  },
  overlay: {
    flex: 1,
    backgroundColor: "#0009",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  dialog: {
    backgroundColor: "#fff",
    padding: 24,
    borderRadius: 20,
    maxWidth: 380,
  },
  dialogTitle: {
    fontFamily: "Montserrat_700Bold",
    fontSize: 20,
    marginBottom: 12,
  },
  dialogText: { fontFamily: "Poppins_400Regular", fontSize: 14 },
  confirm: {
    backgroundColor: "#121738",
    marginTop: 18,
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
});

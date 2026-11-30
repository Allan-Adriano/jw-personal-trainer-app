import { ComponentRef, useRef, useState } from "react";
import { Image } from "expo-image";
import { BlurView } from "expo-blur";
import {
  Keyboard,
  KeyboardAvoidingView,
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
import { Notice } from "../components/Notice";
import {
  demoRegisteredEmails,
  normalizeEmail,
  validateSignUp,
} from "../data/signUp";
import { colors, fonts } from "../theme";

type Props = {
  onBack: () => void; // volta para o Login
  onSignedUp: () => void; // chamado depois do aviso de conta criada
};

export function SignUpScreen({ onBack, onSignedUp }: Props) {
  const { height, width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const emailInput = useRef<ComponentRef<typeof TextInput>>(null);
  const passwordInput = useRef<ComponentRef<typeof TextInput>>(null);
  const confirmInput = useRef<ComponentRef<typeof TextInput>>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState("");
  const [registered, setRegistered] = useState(demoRegisteredEmails);
  const [created, setCreated] = useState(false);
  const compact = Math.max(0.65, Math.min(height / 932, 1));
  const fieldWidth = Math.min(width, 430) - 74;

  function submit() {
    const problem = validateSignUp(
      { name, email, password, confirmPassword },
      registered,
    );
    if (problem) {
      setError(problem);
      return;
    }
    Keyboard.dismiss();
    setRegistered((current) => [...current, normalizeEmail(email)]);
    setPassword("");
    setConfirmPassword("");
    setCreated(true);
  }

  function clearError<T>(setter: (value: T) => void) {
    return (value: T) => {
      setter(value);
      setError("");
    };
  }

  return (
    <View style={styles.screen}>
      <Image
        source={require("../../assets/login-background.png")}
        style={styles.background}
        contentFit="cover"
      />
      <KeyboardAvoidingView
        style={styles.fill}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            minHeight: height,
            paddingBottom: Math.max(insets.bottom, 32),
          }}
        >
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Voltar"
            hitSlop={8}
            onPress={onBack}
            style={[
              styles.back,
              { marginTop: Math.max(insets.top, 60 * compact) + 15 },
            ]}
          >
            <Image
              source={require("../../assets/back.png")}
              style={styles.backImage}
            />
          </Pressable>
          <View
            style={[
              styles.form,
              { marginTop: 40 * compact, width: fieldWidth },
            ]}
          >
            <Text accessibilityRole="header" style={styles.title}>
              Criar conta
            </Text>

            <Text style={styles.label}>Nome completo</Text>
            <View style={styles.inputShell}>
              <BlurView
                intensity={12}
                tint="light"
                style={StyleSheet.absoluteFill}
              />
              <Image
                source={require("../../assets/input-background.svg")}
                style={StyleSheet.absoluteFill}
                contentFit="fill"
              />
              <TextInput
                accessibilityLabel="Nome completo"
                value={name}
                onChangeText={clearError(setName)}
                placeholder="Roberto Almeida"
                placeholderTextColor={colors.white}
                autoCapitalize="words"
                autoComplete="name"
                textContentType="name"
                returnKeyType="next"
                onSubmitEditing={() => emailInput.current?.focus()}
                style={styles.input}
              />
            </View>

            <Text style={[styles.label, styles.nextLabel]}>E-mail</Text>
            <View style={styles.inputShell}>
              <BlurView
                intensity={12}
                tint="light"
                style={StyleSheet.absoluteFill}
              />
              <Image
                source={require("../../assets/input-background.svg")}
                style={StyleSheet.absoluteFill}
                contentFit="fill"
              />
              <TextInput
                ref={emailInput}
                accessibilityLabel="E-mail"
                value={email}
                onChangeText={clearError(setEmail)}
                placeholder="roberto.almeida@gmail.com"
                placeholderTextColor={colors.white}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="email"
                textContentType="emailAddress"
                returnKeyType="next"
                onSubmitEditing={() => passwordInput.current?.focus()}
                style={styles.input}
              />
            </View>

            <Text style={[styles.label, styles.nextLabel]}>Senha</Text>
            <View style={styles.inputShell}>
              <BlurView
                intensity={12}
                tint="light"
                style={StyleSheet.absoluteFill}
              />
              <Image
                source={require("../../assets/input-background.svg")}
                style={StyleSheet.absoluteFill}
                contentFit="fill"
              />
              <TextInput
                ref={passwordInput}
                accessibilityLabel="Senha"
                value={password}
                onChangeText={clearError(setPassword)}
                placeholder="**********"
                placeholderTextColor={colors.white}
                secureTextEntry={!visible}
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="new-password"
                textContentType="newPassword"
                returnKeyType="next"
                onSubmitEditing={() => confirmInput.current?.focus()}
                style={[styles.input, styles.passwordInput]}
              />
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={visible ? "Ocultar senha" : "Mostrar senha"}
                accessibilityState={{ selected: visible }}
                onPress={() => setVisible(!visible)}
                style={styles.eye}
              >
                <Image
                  source={require("../../assets/eye-off.svg")}
                  style={styles.eyeImage}
                />
              </Pressable>
            </View>

            <Text style={[styles.label, styles.nextLabel]}>
              Confirmar senha
            </Text>
            <View style={styles.inputShell}>
              <BlurView
                intensity={12}
                tint="light"
                style={StyleSheet.absoluteFill}
              />
              <Image
                source={require("../../assets/input-background.svg")}
                style={StyleSheet.absoluteFill}
                contentFit="fill"
              />
              <TextInput
                ref={confirmInput}
                accessibilityLabel="Confirmar senha"
                value={confirmPassword}
                onChangeText={clearError(setConfirmPassword)}
                placeholder="**********"
                placeholderTextColor={colors.white}
                secureTextEntry={!visible}
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="new-password"
                textContentType="newPassword"
                returnKeyType="go"
                onSubmitEditing={submit}
                style={[styles.input, styles.passwordInput]}
              />
            </View>

            <View style={styles.errorSlot}>
              {!!error && (
                <Text
                  accessibilityRole="alert"
                  accessibilityLiveRegion="polite"
                  style={styles.error}
                >
                  {error}
                </Text>
              )}
            </View>
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={submit}
            style={({ pressed }) => [
              styles.submit,
              { marginTop: 24 * compact, opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <BlurView
              intensity={25}
              tint="light"
              style={StyleSheet.absoluteFill}
            />
            <Image
              source={require("../../assets/button-glow.svg")}
              style={styles.buttonGlow}
            />
            <Text style={styles.submitText}>Criar conta</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={onBack}
            hitSlop={8}
            style={styles.haveAccount}
          >
            <Text style={styles.haveAccountText}>Já tenho conta</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
      {created && (
        <Notice
          title="Conta criada"
          message="Cadastro realizado no modo de demonstração. Entre com o seu e-mail e a sua senha."
          onClose={() => {
            setCreated(false);
            onSignedUp();
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  screen: { flex: 1, backgroundColor: colors.white },
  background: { ...StyleSheet.absoluteFill, opacity: 0.9 },
  back: { marginLeft: 18, width: 37, height: 37 },
  backImage: { width: 37, height: 37, transform: [{ scaleX: -1 }] },
  form: { marginLeft: 32 },
  title: {
    color: colors.white,
    fontFamily: fonts.body,
    fontSize: 28,
    lineHeight: 38,
    marginLeft: 13,
    marginBottom: 8,
  },
  label: {
    color: colors.white,
    fontFamily: fonts.body,
    fontSize: 20,
    lineHeight: 30,
    marginLeft: 13,
  },
  nextLabel: { marginTop: 12 },
  inputShell: {
    height: 46.341,
    borderRadius: 28,
    overflow: "hidden",
    marginTop: 4,
  },
  input: {
    position: "relative",
    zIndex: 1,
    flex: 1,
    color: colors.white,
    fontFamily: fonts.body,
    fontSize: 19,
    paddingHorizontal: 19,
    paddingVertical: 0,
  },
  passwordInput: { paddingRight: 64, fontSize: 23 },
  eye: {
    zIndex: 2,
    position: "absolute",
    right: 7,
    top: 0,
    width: 48,
    height: 46,
    justifyContent: "center",
    alignItems: "center",
  },
  eyeImage: { width: 33, height: 25 },
  errorSlot: { minHeight: 30, marginTop: 8 },
  error: {
    color: colors.error,
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 23,
    paddingLeft: 12,
  },
  submit: {
    width: 142,
    height: 45,
    borderRadius: 50,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderWidth: 0.5,
    borderColor: "rgba(255,255,255,0.45)",
  },
  buttonGlow: {
    position: "absolute",
    width: 32,
    height: 32,
    left: 55,
    top: 7,
    opacity: 0.1,
  },
  submitText: {
    color: colors.white,
    fontFamily: fonts.button,
    fontSize: 18,
    letterSpacing: 0.18,
  },
  haveAccount: { alignSelf: "center", marginTop: 20 },
  haveAccountText: {
    color: colors.white,
    fontFamily: fonts.body,
    fontSize: 18,
    lineHeight: 27,
    letterSpacing: 0.18,
    textDecorationLine: "underline",
  },
});
import { useState } from "react";
import { Keyboard, Text, View } from "react-native";
import { Button, Field, Screen, TitleBar } from "./UI";

type Props = {
  onBack: () => void;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function RecoveryScreen({ onBack }: Props) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [validated, setValidated] = useState(false);

  function validateEmail() {
    Keyboard.dismiss();
    const normalizedEmail = email.trim();

    if (!emailPattern.test(normalizedEmail)) {
      setError("Digite um endereço de e-mail válido.");
      setValidated(false);
      return;
    }

    setEmail(normalizedEmail);
    setError("");
    setValidated(true);
  }

  return (
    <Screen dark>
      <TitleBar title="Recuperar senha" onBack={onBack} dark />
      <View style={{ paddingHorizontal: 24, paddingTop: 32 }}>
        <Text
          accessibilityRole="header"
          style={{
            color: "#fff",
            fontFamily: "Poppins_600SemiBold",
            fontSize: 22,
            lineHeight: 30,
            marginBottom: 10,
          }}
        >
          Esqueceu sua senha?
        </Text>
        <Text
          style={{
            color: "#c2c4ca",
            fontFamily: "Poppins_400Regular",
            fontSize: 15,
            lineHeight: 23,
            marginBottom: 28,
          }}
        >
          Informe o e-mail usado na sua conta. Vamos verificar se o formato está
          correto para você continuar.
        </Text>

        <Field
          label="E-mail"
          dark
          value={email}
          onChangeText={(value) => {
            setEmail(value);
            setError("");
            setValidated(false);
          }}
          placeholder="voce@exemplo.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          textContentType="emailAddress"
          returnKeyType="done"
          onSubmitEditing={validateEmail}
          error={error}
        />

        <Button title="Continuar" onPress={validateEmail} />

        {validated && (
          <View
            accessibilityRole="alert"
            style={{
              backgroundColor: "#1e2736",
              borderColor: "#4b5563",
              borderRadius: 12,
              borderWidth: 1,
              marginTop: 22,
              padding: 16,
            }}
          >
            <Text
              style={{
                color: "#fff",
                fontFamily: "Poppins_600SemiBold",
                fontSize: 16,
                marginBottom: 6,
              }}
            >
              Formato de e-mail válido
            </Text>
            <Text
              style={{
                color: "#c2c4ca",
                fontFamily: "Poppins_400Regular",
                fontSize: 14,
                lineHeight: 21,
              }}
            >
              Esta tela ainda não envia um link nem verifica se existe uma conta
              com esse endereço. Para ativar a recuperação de verdade, é preciso
              conectar o aplicativo a um serviço de autenticação.
            </Text>
          </View>
        )}
      </View>
    </Screen>
  );
}

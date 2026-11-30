import { useState } from "react";
import { Text, View } from "react-native";
import { Button, Field, Screen, TitleBar } from "./UI";
export function RecoveryScreen({ onBack }: { onBack: () => void }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  return (
    <Screen dark>
      <TitleBar title="Recuperar senha" onBack={onBack} dark />
      <View style={{ padding: 24, paddingTop: 50 }}>
        <Text
          style={{
            fontFamily: "Poppins_400Regular",
            color: "#fff",
            marginBottom: 30,
          }}
        >
          Informe o e-mail da sua conta.
        </Text>
        <Field
          label="E-mail"
          dark
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          error={error}
        />
        <Button
          title="Continuar"
          onPress={() => {
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
              setError("Informe um e-mail válido.");
            else {
              setError("");
              setDone(true);
            }
          }}
        />
        {done && (
          <Text
            accessibilityRole="alert"
            style={{
              fontFamily: "Poppins_400Regular",
              color: "#c8d2ff",
              marginTop: 24,
            }}
          >
            E-mail validado. Nesta prévia, nenhum e-mail é enviado. A
            recuperação da conta depende do serviço de autenticação.
          </Text>
        )}
      </View>
    </Screen>
  );
}

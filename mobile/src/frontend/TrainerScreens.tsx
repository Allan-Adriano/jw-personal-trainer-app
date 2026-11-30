import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Button, Field, Screen, TitleBar } from "./UI";
import { Notice } from "../components/Notice";
import { useAppState } from "./AppState";
export function TrainerScheduleScreen({ onBack }: { onBack: () => void }) {
  const { data, update } = useAppState();
  const [days, setDays] = useState(data.availability.days);
  const [start, setStart] = useState(data.availability.start);
  const [end, setEnd] = useState(data.availability.end);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  return (
    <Screen>
      <TitleBar title="Disponibilidade" onBack={onBack} />
      <View style={{ padding: 24 }}>
        <Text style={{ fontFamily: "Poppins_400Regular", marginBottom: 20 }}>
          Selecione os dias e horários de atendimento.
        </Text>
        {[
          "Segunda",
          "Terça",
          "Quarta",
          "Quinta",
          "Sexta",
          "Sábado",
          "Domingo",
        ].map((day, i) => (
          <Pressable
            accessibilityRole="checkbox"
            accessibilityLabel={day}
            accessibilityState={{ checked: days[i] }}
            onPress={() => setDays((s) => s.map((v, k) => (k === i ? !v : v)))}
            key={day}
            style={{
              flexDirection: "row",
              padding: 15,
              borderRadius: 12,
              backgroundColor: days[i] ? "#121738" : "#e5e5e5",
              marginBottom: 10,
              justifyContent: "space-between",
            }}
          >
            <Text
              style={{
                fontFamily: "Poppins_400Regular",
                color: days[i] ? "#fff" : "#000",
              }}
            >
              {day}
            </Text>
            <Text style={{ color: days[i] ? "#fff" : "#777" }}>
              {days[i] ? "✓" : "○"}
            </Text>
          </Pressable>
        ))}
        <View style={{ marginTop: 20 }}>
          <Field
            label="Início (HH:MM)"
            value={start}
            onChangeText={setStart}
            keyboardType="numbers-and-punctuation"
          />
          <Field
            label="Fim (HH:MM)"
            value={end}
            onChangeText={setEnd}
            keyboardType="numbers-and-punctuation"
          />
        </View>
        {!!error && (
          <Text
            accessibilityRole="alert"
            style={{ color: "#b00", marginBottom: 16 }}
          >
            {error}
          </Text>
        )}
        <Button
          title="Salvar disponibilidade"
          onPress={() => {
            if (
              !/^([01]\d|2[0-3]):[0-5]\d$/.test(start) ||
              !/^([01]\d|2[0-3]):[0-5]\d$/.test(end) ||
              end <= start
            )
              return setError(
                "Informe horários válidos, com o fim após o início.",
              );
            if (!days.some(Boolean))
              return setError("Selecione ao menos um dia.");
            setError("");
            update((s) => ({ ...s, availability: { days, start, end } }));
            setSaved(true);
          }}
        />
      </View>
      {saved && (
        <Notice
          title="Disponibilidade da prévia"
          message="Os horários foram salvos neste aparelho. A agenda real depende da integração do backend."
          onClose={() => setSaved(false)}
        />
      )}
    </Screen>
  );
}
export function FinanceScreen({ onBack }: { onBack: () => void }) {
  return (
    <Screen>
      <TitleBar title="Financeiro e Planos" onBack={onBack} />
      <View style={{ padding: 24, gap: 20 }}>
        {[
          { title: "Plano Mensal", value: "A definir" },
          { title: "Plano Trimestral", value: "A definir" },
        ].map((p) => (
          <View
            key={p.title}
            style={{
              backgroundColor: "#121738",
              padding: 24,
              borderRadius: 18,
            }}
          >
            <Text
              style={{
                fontFamily: "Montserrat_700Bold",
                color: "#fff",
                fontSize: 22,
              }}
            >
              {p.title}
            </Text>
            <Text
              style={{
                fontFamily: "Poppins_400Regular",
                color: "#ddd",
                marginTop: 12,
              }}
            >
              {p.value}
            </Text>
          </View>
        ))}
        <Text style={{ fontFamily: "Poppins_400Regular", fontSize: 14 }}>
          Os valores e as condições dos planos serão exibidos quando estiverem
          disponíveis. Esta prévia não realiza cobranças ou assinaturas.
        </Text>
      </View>
    </Screen>
  );
}

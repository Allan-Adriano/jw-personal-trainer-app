import { useState } from "react";
import { Image } from "expo-image";
import { Pressable, Text, TextInput, View } from "react-native";
import { Asset, Back, Button, Gradient, Screen } from "./UI";
import { SelectField } from "./SelectField";
import { exercises } from "./catalog";
import { Assignment, useAppState } from "./AppState";
import { designAssets } from "./assets";
type Draft = {
  exerciseId: string;
  sets: string;
  reps: string;
  minutes: string;
  note: string;
};
const blank = (): Draft => ({
  exerciseId: "",
  sets: "",
  reps: "",
  minutes: "",
  note: "",
});
export function PlanEditorScreen({
  studentId,
  week,
  day,
  assignmentId,
  onBack,
}: {
  studentId: string;
  week: number;
  day: number;
  assignmentId?: string;
  onBack: () => void;
}) {
  const { data, update } = useAppState();
  const student =
    data.students.find((s) => s.id === studentId) ?? data.students[0];
  const editing = data.assignments.find((a) => a.id === assignmentId);
  const [drafts, setDrafts] = useState<Draft[]>(
    editing
      ? [
          {
            exerciseId: editing.exerciseId,
            sets: String(editing.sets),
            reps: String(editing.reps),
            minutes: String(editing.minutes),
            note: editing.note,
          },
        ]
      : [blank()],
  );
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const draft = drafts[step];
  const change = (key: keyof Draft, value: string) => {
    setDrafts((s) =>
      s.map((v, i) => (i === step ? { ...v, [key]: value } : v)),
    );
    setError("");
  };
  function validate() {
    if (!draft.exerciseId || !draft.sets || !draft.reps || !draft.minutes) {
      setError("Selecione o exercício, as séries, as repetições e o tempo.");
      return false;
    }
    return true;
  }
  function next() {
    if (!validate()) return;
    if (step === 5) {
      save();
      return;
    }
    setDrafts((s) => (s[step + 1] ? s : [...s, blank()]));
    setStep(step + 1);
  }
  function save() {
    if (!validate()) return;
    const valid = drafts.filter(
      (d) => d.exerciseId && d.sets && d.reps && d.minutes,
    );
    const items: Assignment[] = valid.map((d, i) => ({
      id: editing?.id ?? `assignment-${Date.now()}-${i}`,
      exerciseId: d.exerciseId,
      sets: Number(d.sets),
      reps: Number(d.reps),
      minutes: Number(d.minutes),
      note: d.note,
      studentId,
      week,
      day,
      done: editing?.done ?? false,
    }));
    update((s) => ({
      ...s,
      assignments: [
        ...s.assignments.filter((a) => a.id !== editing?.id),
        ...items,
      ],
    }));
    onBack();
  }
  const numbers = (values: number[]) =>
    values.map((n) => ({ label: String(n), value: String(n) }));
  return (
    <Screen>
      <Gradient
        style={{
          marginHorizontal: 11,
          borderTopLeftRadius: 25,
          borderTopRightRadius: 25,
          minHeight: 802,
          paddingHorizontal: 14,
          paddingTop: 26,
          paddingBottom: 22,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 12,
            marginHorizontal: 18,
          }}
        >
          <Text
            accessibilityRole="header"
            style={{
              fontFamily: "Montserrat_700Bold",
              fontSize: 16,
              color: "#fff",
              flex: 1,
            }}
          >
            Área de cadastro
          </Text>
          <View
            style={{
              flexDirection: "row",
              gap: 15,
              backgroundColor: "#d9d9d9",
              borderRadius: 5,
              paddingHorizontal: 9,
              paddingVertical: 2,
              alignItems: "center",
            }}
          >
            <Image
              source={designAssets[student.image]?.source}
              style={{ width: 21, height: 21, borderRadius: 21 }}
            />
            <Text style={{ fontFamily: "Montserrat_400Regular", fontSize: 23 }}>
              {student.name}
            </Text>
          </View>
          <Back onPress={onBack} dark />
        </View>
        <View
          style={{
            marginTop: 20,
            padding: 16,
            backgroundColor: "#d9d9d9",
            borderRadius: 10,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Text style={{ fontFamily: "Montserrat_700Bold", fontSize: 15 }}>
            Semana {week} - maio
          </Text>
          <Asset name="dac48" width={20} height={22} />
        </View>
        <View
          style={{
            flexDirection: "row",
            gap: 10,
            backgroundColor: "#d9d9d9",
            borderRadius: 50,
            marginTop: 8,
            padding: 8,
            paddingHorizontal: 18,
          }}
        >
          {Array.from({ length: 6 }, (_, i) => (
            <View
              key={i}
              style={{
                flex: 1,
                height: 19,
                borderRadius: 50,
                borderWidth: 2,
                borderColor: "#fff",
                backgroundColor: i === step ? "#121738" : "#fff",
              }}
            />
          ))}
        </View>
        <Text
          style={{
            fontFamily: "Montserrat_700Bold",
            fontSize: 15,
            color: "#fff",
            textAlign: "center",
            marginTop: 14,
          }}
        >
          {
            ["Primeiro", "Segundo", "Terceiro", "Quarto", "Quinto", "Sexto"][
              step
            ]
          }{" "}
          exercício
        </Text>
        <View style={{ marginTop: 47, marginHorizontal: 7 }}>
          <Text
            style={{
              fontFamily: "Montserrat_700Bold",
              fontSize: 15,
              color: "#fff",
              marginBottom: 13,
            }}
          >
            Exercício
          </Text>
          <SelectField
            label="Exercício"
            value={draft.exerciseId}
            options={exercises.map((e) => ({ label: e.title, value: e.id }))}
            placeholder="Selecione o exercício desejado"
            onChange={(v) => change("exerciseId", v)}
          />
          <View style={{ flexDirection: "row", gap: 25, marginTop: 25 }}>
            {[
              {
                key: "sets",
                label: "Séries",
                options: numbers([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]),
              },
              {
                key: "reps",
                label: "Repetições",
                options: numbers([6, 8, 10, 12, 15, 20, 25, 30]),
              },
              {
                key: "minutes",
                label: "Tempo",
                options: [1, 2, 3, 5, 10, 15, 20, 30, 45, 60].map((n) => ({
                  label: `${n} Min`,
                  value: String(n),
                })),
              },
            ].map((f) => (
              <View key={f.key} style={{ flex: 1 }}>
                <Text
                  style={{
                    fontFamily: "Montserrat_700Bold",
                    fontSize: 14,
                    color: "#fff",
                    marginBottom: 10,
                  }}
                >
                  {f.label}
                </Text>
                <SelectField
                  label={f.label}
                  value={draft[f.key as "sets" | "reps" | "minutes"]}
                  options={f.options}
                  onChange={(v) => change(f.key as keyof Draft, v)}
                />
              </View>
            ))}
          </View>
          <Text
            style={{
              fontFamily: "Montserrat_700Bold",
              fontSize: 15,
              color: "#fff",
              marginTop: 26,
              marginBottom: 12,
            }}
          >
            Observação
          </Text>
          <TextInput
            accessibilityLabel="Observação"
            placeholder="Escreva sua observação aqui"
            placeholderTextColor="#666"
            value={draft.note}
            onChangeText={(v) => change("note", v)}
            multiline
            style={{
              backgroundColor: "#d9d9d9",
              padding: 13,
              borderRadius: 12,
              minHeight: 62,
              textAlignVertical: "top",
              fontFamily: "Poppins_400Regular",
              fontSize: 14,
            }}
          />
          {!!error && (
            <Text
              accessibilityRole="alert"
              style={{
                fontFamily: "Poppins_400Regular",
                fontSize: 12,
                color: "#ffb4b4",
                marginTop: 15,
              }}
            >
              {error}
            </Text>
          )}
          <View style={{ flexDirection: "row", gap: 64, marginTop: 56 }}>
            <Button
              title="Anterior"
              light
              disabled={step === 0}
              onPress={() => setStep(step - 1)}
              style={{ flex: 1, minHeight: 38, padding: 7, borderRadius: 10 }}
            />
            <Button
              title={editing ? "Salvar" : step === 5 ? "Concluir" : "Próximo"}
              onPress={editing ? save : next}
              style={{
                flex: 1,
                minHeight: 38,
                padding: 7,
                borderRadius: 10,
                backgroundColor: "#176416",
              }}
            />
          </View>
          <Button
            title="Salvar treino"
            onPress={save}
            style={{ marginTop: 24, backgroundColor: "#121738" }}
          />
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Adicionar próximo exercício"
          onPress={next}
          style={{
            alignSelf: "flex-end",
            width: 61,
            height: 61,
            borderRadius: 61,
            backgroundColor: "#d9d9d9",
            marginTop: 44,
            marginRight: 5,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text style={{ fontSize: 60, color: "#121738", lineHeight: 65 }}>
            +
          </Text>
        </Pressable>
      </Gradient>
    </Screen>
  );
}

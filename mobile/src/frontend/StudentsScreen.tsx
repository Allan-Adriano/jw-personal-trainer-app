import { useState } from "react";
import { Image } from "expo-image";
import { Modal, Pressable, Text, TextInput, View } from "react-native";
import { Action, Asset, Back, Button, Empty, Field, Screen } from "./UI";
import { useAppState } from "./AppState";
import { byId, normalize } from "./catalog";
import { designAssets } from "./assets";
export function StudentsScreen({
  onStudent,
  onSettings,
}: {
  onStudent: (id: string) => void;
  onSettings: () => void;
}) {
  const { data, update } = useAppState();
  const [query, setQuery] = useState("");
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  function add() {
    if (!name.trim()) return setError("Informe o nome do aluno.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return setError("Informe um e-mail válido.");
    if (
      data.students.some((s) => s.email.toLowerCase() === email.toLowerCase())
    )
      return setError("Já existe um aluno com este e-mail.");
    update((s) => ({
      ...s,
      students: [
        ...s.students,
        {
          id: `student-${Date.now()}`,
          name: name.trim(),
          email: email.trim(),
          image: "f65ae",
        },
      ],
    }));
    setAdding(false);
    setName("");
    setEmail("");
    setError("");
  }
  const visible = data.students.filter((s) =>
    normalize(s.name).includes(normalize(query)),
  );
  return (
    <Screen>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 16,
          paddingHorizontal: 9,
        }}
      >
        <View
          style={{
            backgroundColor: "#191919",
            height: 47,
            borderRadius: 13,
            flex: 1,
            flexDirection: "row",
            gap: 11,
            alignItems: "center",
            paddingHorizontal: 14,
          }}
        >
          <Asset name="98f05" />
          <TextInput
            accessibilityLabel="Procurar alunos"
            placeholder="Procurar alunos"
            placeholderTextColor="#fff"
            value={query}
            onChangeText={setQuery}
            style={{
              flex: 1,
              color: "#fff",
              fontFamily: "AndadaPro_400Regular",
              fontSize: 16,
            }}
          />
        </View>
        <Action label="Adicionar aluno" onPress={() => setAdding(true)}>
          <Text style={{ fontSize: 40, lineHeight: 42, fontWeight: "200" }}>
            +
          </Text>
        </Action>
        <Action label="Configurações de alunos" onPress={onSettings}>
          <Asset name="ef2a3" />
        </Action>
      </View>
      <View style={{ marginTop: 38, paddingHorizontal: 9, gap: 11 }}>
        {visible.map((s) => (
          <Pressable
            key={s.id}
            accessibilityRole="button"
            accessibilityLabel={`Abrir aluno ${s.name}`}
            onPress={() => onStudent(s.id)}
            style={{
              height: 49,
              borderRadius: 10,
              borderWidth: 1,
              borderColor: "#b1b1b1",
              backgroundColor: "#d9d9d9",
              paddingHorizontal: 28,
              flexDirection: "row",
              alignItems: "center",
              gap: 11,
            }}
          >
            <Image
              source={designAssets[s.image]?.source}
              contentFit="cover"
              style={{ width: 36, height: 36, borderRadius: 36 }}
            />
            <Text
              style={{
                fontFamily: "Montserrat_700Bold",
                fontSize: 25,
                flex: 1,
              }}
            >
              {s.name}
            </Text>
            <Asset name="e59e9" width={35} height={29} />
          </Pressable>
        ))}
        {!visible.length && <Empty text="Nenhum aluno encontrado." />}
      </View>
      <Modal
        visible={adding}
        transparent
        onRequestClose={() => setAdding(false)}
        animationType="fade"
      >
        <View
          style={{
            flex: 1,
            backgroundColor: "#0009",
            padding: 24,
            justifyContent: "center",
          }}
        >
          <View
            style={{ backgroundColor: "#fff", borderRadius: 18, padding: 24 }}
          >
            <Text
              style={{
                fontFamily: "Montserrat_700Bold",
                fontSize: 23,
                marginBottom: 20,
              }}
            >
              Cadastrar aluno
            </Text>
            <Field label="Nome do aluno" value={name} onChangeText={setName} />
            <Field
              label="E-mail do aluno"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
            {!!error && (
              <Text
                accessibilityRole="alert"
                style={{ color: "#c00", marginBottom: 15 }}
              >
                {error}
              </Text>
            )}
            <Button title="Adicionar aluno" onPress={add} />
            <Button
              title="Cancelar"
              light
              style={{ marginTop: 10 }}
              onPress={() => setAdding(false)}
            />
          </View>
        </View>
      </Modal>
    </Screen>
  );
}
const monthNames = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];
const days = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
export function StudentPlanScreen({
  studentId,
  onBack,
  onCreate,
}: {
  studentId: string;
  onBack: () => void;
  onCreate: (week: number, day: number, assignmentId?: string) => void;
}) {
  const { data, update } = useAppState();
  const student =
    data.students.find((s) => s.id === studentId) ?? data.students[0];
  const [week, setWeek] = useState(3);
  const [day, setDay] = useState(0);
  const [weeksOpen, setWeeksOpen] = useState(false);
  const [calendar, setCalendar] = useState(false);
  const [month, setMonth] = useState(4);
  const [date, setDate] = useState(11);
  const year = new Date().getFullYear();
  const monthDays = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const visible = data.assignments.filter(
    (a) => a.studentId === studentId && a.week === week && a.day === day,
  );
  return (
    <Screen>
      <View
        style={{
          flexDirection: "row",
          paddingHorizontal: 30,
          gap: 21,
          marginTop: 13,
          alignItems: "flex-start",
        }}
      >
        <View style={{ flex: 1, gap: 20 }}>
          <Pressable
            accessibilityRole="button"
            onPress={() => onCreate(week, day)}
            style={{
              backgroundColor: "#d9d9d9",
              borderRadius: 10,
              borderWidth: 1,
              borderColor: "#aaa",
              height: 49,
              paddingHorizontal: 10,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Text style={{ fontFamily: "Montserrat_700Bold", fontSize: 15 }}>
              Cadastrar treino
            </Text>
            <Text style={{ fontSize: 33 }}>+</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Selecionar semana"
            onPress={() => setWeeksOpen(!weeksOpen)}
            style={{
              backgroundColor: "#d9d9d9",
              borderRadius: 10,
              borderWidth: 1,
              borderColor: "#aaa",
              height: 49,
              paddingHorizontal: 11,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Text style={{ fontFamily: "Montserrat_700Bold", fontSize: 14 }}>
              Semana {week} -{" "}
              {
                [
                  "Janeiro",
                  "Fevereiro",
                  "Março",
                  "Abril",
                  "Maio",
                  "Junho",
                  "Julho",
                  "Agosto",
                  "Setembro",
                  "Outubro",
                  "Novembro",
                  "Dezembro",
                ][month]
              }
            </Text>
            <Action label="Abrir calendário" onPress={() => setCalendar(true)}>
              <Asset name="dac48" width={21} height={23} />
            </Action>
          </Pressable>
        </View>
        <View
          style={{
            backgroundColor: "#d9d9d9",
            borderRadius: 5,
            width: 153,
            height: 133,
            alignItems: "center",
            paddingTop: 13,
          }}
        >
          <Image
            source={designAssets[student.image]?.source}
            contentFit="cover"
            style={{ width: 72, height: 72, borderRadius: 72 }}
          />
          <Text
            style={{
              fontFamily: "Montserrat_400Regular",
              fontSize: 24,
              marginTop: 2,
            }}
          >
            {student.name}
          </Text>
        </View>
        <View style={{ position: "absolute", right: 0, top: -10 }}>
          <Back onPress={onBack} />
        </View>
      </View>
      {weeksOpen && (
        <View
          style={{
            marginLeft: 28,
            width: 190,
            backgroundColor: "#d9d9d9",
            borderRadius: 12,
            borderWidth: 1,
            borderColor: "#aaa",
            elevation: 8,
            marginTop: 4,
          }}
        >
          {[1, 2, 3, 4, 5].map((w) => (
            <Pressable
              key={w}
              accessibilityRole="button"
              onPress={() => {
                setWeek(w);
                setWeeksOpen(false);
              }}
              style={{
                padding: 11,
                borderRadius: 10,
                backgroundColor: w === week ? "#121738" : "#d9d9d9",
              }}
            >
              <Text
                style={{
                  fontFamily: "Montserrat_700Bold",
                  fontSize: 15,
                  color: w === week ? "#fff" : "#000",
                }}
              >
                Semana {w} - {monthNames[month]}
              </Text>
            </Pressable>
          ))}
        </View>
      )}
      <View
        style={{
          backgroundColor: "#d9d9d9",
          marginHorizontal: 23,
          marginTop: 17,
          paddingHorizontal: 20,
          paddingVertical: 6,
          borderRadius: 50,
          flexDirection: "row",
          gap: 10,
        }}
      >
        {days.map((d, i) => (
          <Pressable
            key={d}
            accessibilityRole="tab"
            accessibilityLabel={d}
            accessibilityState={{ selected: day === i }}
            onPress={() => setDay(i)}
            style={{
              flex: 1,
              height: 12,
              borderRadius: 50,
              borderWidth: 2,
              borderColor: "#fff",
              backgroundColor: day === i ? "#121738" : "#fff",
            }}
          />
        ))}
      </View>
      <Text
        style={{
          textAlign: "center",
          fontFamily: "Poppins_400Regular",
          fontSize: 13,
          marginTop: 13,
          marginBottom: 10,
        }}
      >
        {days[day]}
      </Text>
      <View style={{ paddingHorizontal: 40, gap: 25 }}>
        {visible.map((a) => (
          <View
            key={a.id}
            style={{
              backgroundColor: "#d9d9d9",
              borderRadius: 12,
              padding: 6,
              flexDirection: "row",
              alignItems: "center",
              gap: 16,
              minHeight: 90,
            }}
          >
            <Image
              source={byId(a.exerciseId).image}
              contentFit="cover"
              style={{ width: 75, height: 75, borderRadius: 10 }}
            />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Editar ${byId(a.exerciseId).title}`}
              onPress={() => onCreate(week, day, a.id)}
              style={{ flex: 1 }}
            >
              <Text style={{ fontFamily: "Poppins_400Regular", fontSize: 12 }}>
                {byId(a.exerciseId).title}
              </Text>
              <Text
                style={{
                  fontFamily: "Poppins_400Regular",
                  fontSize: 12,
                  color: "#666",
                  marginTop: 7,
                }}
              >
                {a.sets} séries - 8 a {a.reps} repetições
              </Text>
              {!!a.note && (
                <Text style={{ fontSize: 11, color: "#555", marginTop: 4 }}>
                  {a.note}
                </Text>
              )}
            </Pressable>
            <View>
              <Action
                label={`Editar exercício ${byId(a.exerciseId).title}`}
                onPress={() => onCreate(week, day, a.id)}
              >
                <Asset name="07b6d" width={22} height={23} />
              </Action>
              <Pressable
                accessibilityRole="checkbox"
                accessibilityLabel={`Marcar realização de ${byId(a.exerciseId).title}`}
                accessibilityState={{ checked: a.done }}
                onPress={() =>
                  update((s) => ({
                    ...s,
                    assignments: s.assignments.map((v) =>
                      v.id === a.id ? { ...v, done: !v.done } : v,
                    ),
                  }))
                }
                style={{ alignItems: "center", padding: 5 }}
              >
                <Text style={{ color: a.done ? "#156a13" : "#666" }}>
                  {a.done ? "☑" : "☐"}
                </Text>
              </Pressable>
            </View>
          </View>
        ))}
        {!visible.length && (
          <Empty text="Nenhum exercício cadastrado para este dia. Toque em Cadastrar treino para adicionar." />
        )}
      </View>
      <Modal
        visible={calendar}
        transparent
        onRequestClose={() => setCalendar(false)}
        animationType="fade"
      >
        <View
          style={{
            flex: 1,
            backgroundColor: "#0005",
            justifyContent: "center",
            padding: 20,
          }}
        >
          <View
            style={{
              backgroundColor: "#fff",
              borderRadius: 23,
              padding: 20,
              elevation: 10,
            }}
          >
            <Text
              style={{
                fontFamily: "Montserrat_500Medium",
                fontSize: 18,
                marginBottom: 12,
              }}
            >
              {year}
            </Text>
            <View style={{ flexDirection: "row" }}>
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: "row" }}>
                  {["Do", "Se", "Te", "Qu", "Qi", "Se", "Sa"].map((d, i) => (
                    <Text
                      key={i}
                      style={{
                        width: "14.28%",
                        textAlign: "center",
                        paddingVertical: 8,
                      }}
                    >
                      {d}
                    </Text>
                  ))}
                </View>
                <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
                  {Array.from({ length: firstDay }, (_, i) => (
                    <View
                      key={`blank-${i}`}
                      style={{ width: "14.28%", height: 37 }}
                    />
                  ))}
                  {Array.from({ length: monthDays }, (_, i) => (
                    <Pressable
                      key={i}
                      accessibilityRole="button"
                      accessibilityLabel={`Dia ${i + 1}`}
                      onPress={() => setDate(i + 1)}
                      style={{
                        width: "14.28%",
                        height: 37,
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Text
                        style={{
                          backgroundColor:
                            date === i + 1 ? "#121738" : "transparent",
                          color: date === i + 1 ? "#fff" : "#000",
                          padding: 7,
                          borderRadius: 8,
                        }}
                      >
                        {i + 1}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>
              <ScrollMonths
                month={month}
                onChange={(m) => {
                  setMonth(m);
                  setDate((d) =>
                    Math.min(d, new Date(year, m + 1, 0).getDate()),
                  );
                }}
              />
            </View>
            <Button
              title="Selecionar"
              onPress={() => {
                setWeek(Math.min(5, Math.ceil(date / 7)));
                setCalendar(false);
              }}
              style={{ marginTop: 15 }}
            />
            <Button
              title="Cancelar"
              light
              onPress={() => setCalendar(false)}
              style={{ marginTop: 8 }}
            />
          </View>
        </View>
      </Modal>
    </Screen>
  );
}
function ScrollMonths({
  month,
  onChange,
}: {
  month: number;
  onChange: (v: number) => void;
}) {
  return (
    <View style={{ width: 57, alignItems: "center" }}>
      {[
        "Jan",
        "Fev",
        "Mar",
        "Abr",
        "Mai",
        "Jun",
        "Jul",
        "Ago",
        "Set",
        "Out",
        "Nov",
        "Dez",
      ].map((m, i) => (
        <Pressable
          key={m}
          accessibilityRole="button"
          onPress={() => onChange(i)}
          style={{ paddingVertical: 4 }}
        >
          <Text
            style={{
              fontWeight: i === month ? "bold" : "normal",
              color: i === month ? "#000" : "#888",
            }}
          >
            {m}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

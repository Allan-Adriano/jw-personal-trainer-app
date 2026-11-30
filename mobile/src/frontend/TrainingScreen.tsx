import { Image } from "expo-image";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Asset, Back, Screen, Gradient } from "./UI";
import { byId, workoutPlans } from "./catalog";
import { useAppState } from "./AppState";
export function ProgressBars({
  count,
  total = 6,
}: {
  count: number;
  total?: number;
}) {
  return (
    <View style={{ flexDirection: "row", gap: 10, marginTop: 8 }}>
      {Array.from({ length: total }, (_, i) => (
        <View
          key={i}
          style={{
            height: 11,
            flex: 1,
            borderRadius: 50,
            borderWidth: 2,
            borderColor: "#fff",
            backgroundColor: i < count ? "#121738" : "#fff",
          }}
        />
      ))}
    </View>
  );
}
export function TrainingScreen({
  onPlan,
  onAppointments,
}: {
  onPlan: (id: string) => void;
  onAppointments: () => void;
}) {
  const { data } = useAppState();
  const count = data.completed.length;
  return (
    <Screen dark wallpaper wallpaperOffset={74}>
      <View style={styles.content}>
        <Text
          accessibilityRole="header"
          style={[styles.title, { marginTop: 27, lineHeight: 35 }]}
        >
          Treinos
        </Text>
        <View style={{ marginTop: 32 }}>
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text style={styles.small}>Semana 1</Text>
            <Text style={styles.small}>{Math.min(count, 6)}/6 concluídos</Text>
          </View>
          <ProgressBars count={Math.min(count, 6)} />
        </View>
        <Text style={[styles.label, { marginTop: 39, marginBottom: 20 }]}>
          Próximo Treino
        </Text>
        {workoutPlans.map((p, index) => (
          <View key={p.id}>
            {index === 1 && (
              <Text style={[styles.label, { marginTop: 31, marginBottom: 20 }]}>
                Treinos futuros
              </Text>
            )}
            <View style={[styles.plan, { marginBottom: index === 1 ? 21 : 0 }]}>
              <View style={{ flexDirection: "row", gap: 12 }}>
                <Image
                  source={p.image}
                  style={{
                    width: 56,
                    height: 51,
                    borderRadius: 10,
                    marginTop: 6,
                  }}
                  contentFit="cover"
                />
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      fontFamily: "Poppins_400Regular",
                      fontSize: 15,
                      color: "#fff",
                    }}
                  >
                    {p.title}
                  </Text>
                  <View
                    style={{
                      flexDirection: "row",
                      gap: 6,
                      marginTop: 15,
                      alignItems: "center",
                    }}
                  >
                    <Asset name="853b0" />
                    <Text style={styles.meta}>{p.duration}</Text>
                    <View style={{ marginLeft: 36 }}>
                      <Asset name="80ae9" />
                    </View>
                    <Text style={styles.meta}>
                      {p.exerciseIds.length} exercícios
                    </Text>
                  </View>
                </View>
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Começar ${p.title}`}
                onPress={() => onPlan(p.id)}
                style={{ marginTop: 19 }}
              >
                <Gradient
                  style={{
                    minHeight: 28,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Text style={styles.meta}>Começar</Text>
                </Gradient>
              </Pressable>
            </View>
          </View>
        ))}
        <Pressable
          accessibilityRole="button"
          onPress={onAppointments}
          style={{ paddingVertical: 20 }}
        >
          <Text style={[styles.small, { textDecorationLine: "underline" }]}>
            Meus agendamentos
          </Text>
        </Pressable>
      </View>
    </Screen>
  );
}
export function PlanScreen({
  id,
  onBack,
  onExercise,
}: {
  id: string;
  onBack: () => void;
  onExercise: (exerciseId: string, completionId: string) => void;
}) {
  const { data, update } = useAppState();
  const plan = workoutPlans.find((p) => p.id === id) ?? workoutPlans[0];
  const completed = plan.exerciseIds.filter((e, i) =>
    data.completed.includes(`${id}:${e}:${i}`),
  ).length;
  return (
    <Screen dark wallpaper wallpaperOffset={74}>
      <View style={{ marginLeft: 18 }}>
        <Back onPress={onBack} dark />
      </View>
      <View style={[styles.content, { paddingTop: 0 }]}>
        <Text accessibilityRole="header" style={styles.title}>
          Treinos
        </Text>
        <View style={{ marginTop: 28 }}>
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text style={styles.small}>Exercícios</Text>
            <Text style={styles.small}>
              {completed}/{plan.exerciseIds.length} concluídos
            </Text>
          </View>
          <ProgressBars count={completed} total={plan.exerciseIds.length} />
        </View>
        <Text style={[styles.label, { marginTop: 46, marginBottom: 32 }]}>
          Próximo Exercício
        </Text>
        {plan.exerciseIds.map((exerciseId, i) => {
          const e = byId(exerciseId),
            key = `${id}:${exerciseId}:${i}`,
            done = data.completed.includes(key);
          return (
            <View key={key} style={styles.exercise}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Abrir ${e.title}`}
                onPress={() => onExercise(exerciseId, key)}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  flex: 1,
                  gap: 12,
                }}
              >
                <Image
                  source={e.image}
                  contentFit="cover"
                  style={{ width: 75, height: 75, borderRadius: 10 }}
                />
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      fontFamily: "Poppins_400Regular",
                      fontSize: 12,
                      color: "#fff",
                    }}
                  >
                    {e.title}
                  </Text>
                  <Text
                    style={{
                      fontFamily: "Poppins_400Regular",
                      fontSize: 12,
                      color: "#c6c6c6",
                      marginTop: 6,
                    }}
                  >
                    {e.sets} séries - 8 a {e.reps} repetições
                  </Text>
                </View>
              </Pressable>
              <Pressable
                accessibilityRole="checkbox"
                accessibilityLabel={`Concluir ${e.title}`}
                accessibilityState={{ checked: done }}
                onPress={() =>
                  update((s) => ({
                    ...s,
                    completed: done
                      ? s.completed.filter((v) => v !== key)
                      : [...s.completed, key],
                  }))
                }
                style={{
                  minWidth: 36,
                  minHeight: 44,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {done ? (
                  <Asset name="38aa1" />
                ) : (
                  <View
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: 20,
                      borderWidth: 1,
                      borderColor: "#fff6",
                    }}
                  />
                )}
              </Pressable>
            </View>
          );
        })}
      </View>
    </Screen>
  );
}
const styles = StyleSheet.create({
  content: { paddingLeft: 41, paddingRight: 44, paddingBottom: 30 },
  title: { fontFamily: "Poppins_400Regular", fontSize: 23, color: "#fff" },
  small: { fontFamily: "Poppins_400Regular", fontSize: 15, color: "#fff" },
  label: { fontFamily: "Poppins_400Regular", fontSize: 16, color: "#fff" },
  plan: {
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 16,
    borderRadius: 20,
    backgroundColor: "#383838d9",
    minHeight: 135,
  },
  meta: { fontFamily: "Poppins_400Regular", fontSize: 12, color: "#fff" },
  exercise: {
    backgroundColor: "#ffffff40",
    borderRadius: 12,
    padding: 6,
    marginBottom: 16,
    minHeight: 90,
    flexDirection: "row",
    alignItems: "center",
  },
});

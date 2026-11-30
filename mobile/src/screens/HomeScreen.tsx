import { useState } from "react";
import { Image } from "expo-image";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { categories, Category, workouts } from "../data/workouts";
import { Button, Logo, Screen } from "../frontend/UI";
const exerciseIds = [
  "supino",
  "pulley",
  "rosca",
  "extensora",
  "barra",
  "agachamento",
  "puxada",
];
export function HomeScreen({
  onExercise,
}: {
  onExercise: (id: string) => void;
}) {
  const { width } = useWindowDimensions();
  const s = Math.min(width, 430) / 430;
  const [category, setCategory] = useState<Category>("Geral");
  const [more, setMore] = useState(false);
  const filtered = workouts.filter(
    (w) => category === "Geral" || w.category === category,
  );
  const all = category === "Geral";
  return (
    <Screen scroll={false}>
      <View
        style={{
          height: 68,
          flexDirection: "row",
          alignItems: "flex-start",
          justifyContent: "space-between",
          paddingLeft: 23 * s,
          paddingRight: 34 * s,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            height: 52,
            gap: 12 * s,
          }}
        >
          {(["Geral", "Peito", "Costas"] as const).map((item) => (
            <Pressable
              key={item}
              accessibilityRole="tab"
              accessibilityState={{ selected: category === item }}
              onPress={() => setCategory(item)}
              style={{ minHeight: 44, justifyContent: "center" }}
            >
              <Text style={styles.category}>{item}</Text>
              {category === item && (
                <View
                  style={{
                    height: 1,
                    backgroundColor: "#000",
                    position: "absolute",
                    bottom: 9,
                    left: 0,
                    width: 44,
                  }}
                />
              )}
            </Pressable>
          ))}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Mais categorias"
            onPress={() => setMore(true)}
            style={{ minHeight: 44, minWidth: 30, justifyContent: "center" }}
          >
            <Text style={styles.category}>...</Text>
          </Pressable>
        </View>
        <Logo width={94} />
      </View>
      {!["Geral", "Peito", "Costas"].includes(category) && (
        <Text
          style={{
            fontFamily: "Montserrat_400Regular",
            marginLeft: 23,
            marginBottom: 10,
          }}
        >
          {category}
        </Text>
      )}
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ flex: 1, marginLeft: 6, marginRight: 5 }}
        contentContainerStyle={{
          minHeight:
            (all ? 1385 : Math.ceil(filtered.length / 2) * 380 + 20) * s,
        }}
      >
        {filtered.map((w, index) => (
          <View
            key={w.id}
            style={{
              position: "absolute",
              left: (all ? w.x : index % 2 === 0 ? 7 : 220) * s,
              top: (all ? w.y : Math.floor(index / 2) * 380 + 9) * s,
              width: w.width * s,
              height: w.height * s,
              borderRadius: 16,
              overflow: "hidden",
              backgroundColor: "#191919",
            }}
          >
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Ver ${w.title}`}
              onPress={() => onExercise(exerciseIds[Number(w.id) - 1])}
              style={{ flex: 1 }}
            >
              <Image
                source={w.image}
                contentFit="cover"
                style={{
                  position: "absolute",
                  height: "100%",
                  width: `${w.imageWidth * 100}%`,
                  left: `${w.imageLeft * 100}%`,
                }}
              />
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Opções de ${w.title}`}
              onPress={() => onExercise(exerciseIds[Number(w.id) - 1])}
              style={{
                position: "absolute",
                bottom: 10,
                right: 0,
                width: 44,
                height: 44,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text
                style={{
                  color: "#fff",
                  fontFamily: "Montserrat_400Regular",
                  fontSize: 36,
                  marginTop: -12,
                }}
              >
                ...
              </Text>
            </Pressable>
          </View>
        ))}
      </ScrollView>
      <Modal
        transparent
        visible={more}
        onRequestClose={() => setMore(false)}
        animationType="fade"
      >
        <Pressable style={styles.overlay} onPress={() => setMore(false)}>
          <View style={styles.sheet}>
            <Text
              style={{
                fontFamily: "Poppins_400Regular",
                fontSize: 20,
                marginBottom: 12,
              }}
            >
              Categorias
            </Text>
            {categories.map((c) => (
              <Pressable
                key={c}
                accessibilityRole="button"
                onPress={() => {
                  setCategory(c);
                  setMore(false);
                }}
                style={{ minHeight: 48, justifyContent: "center" }}
              >
                <Text style={styles.category}>{c}</Text>
              </Pressable>
            ))}
            <Button title="Fechar" onPress={() => setMore(false)} />
          </View>
        </Pressable>
      </Modal>
    </Screen>
  );
}
const styles = StyleSheet.create({
  category: {
    fontFamily: "Montserrat_400Regular",
    fontSize: 16,
    color: "#000",
  },
  overlay: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#0009",
  },
  sheet: {
    backgroundColor: "#fff",
    padding: 24,
    borderRadius: 16,
    width: "100%",
    maxWidth: 380,
    alignSelf: "center",
  },
});

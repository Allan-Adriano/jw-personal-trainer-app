import { useEffect, useState } from "react";
import { Image } from "expo-image";
import {
  BackHandler,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { categories, Category, Workout, workouts } from "../data/workouts";
import { colors, fonts } from "../theme";
import { WorkoutDetailScreen } from "./WorkoutDetailScreen";

type Filter = Category | "Salvos";
const filters: Filter[] = [...categories, "Salvos"];

export function WorkoutsScreen({ onBack }: { onBack: () => void }) {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const scale = Math.min(width, 430) / 430;
  const [filter, setFilter] = useState<Filter>("Geral");
  const [saved, setSaved] = useState<string[]>([]);
  const [selected, setSelected] = useState<Workout | null>(null);

  // Com o detalhe aberto, o botão voltar do Android fecha só o detalhe.
  useEffect(() => {
    if (!selected) return undefined;
    const subscription = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        setSelected(null);
        return true;
      },
    );
    return () => subscription.remove();
  }, [selected]);

  const visible = workouts.filter((workout) => {
    if (filter === "Geral") return true;
    if (filter === "Salvos") return saved.includes(workout.id);
    return workout.category === filter;
  });

  function toggleSaved(id: string) {
    setSaved((current) =>
      current.includes(id)
        ? current.filter((value) => value !== id)
        : [...current, id],
    );
  }

  if (selected) {
    return (
      <WorkoutDetailScreen
        workout={selected}
        saved={saved.includes(selected.id)}
        onToggleSaved={() => toggleSaved(selected.id)}
        onBack={() => setSelected(null)}
      />
    );
  }

  return (
    <View style={styles.screen}>
      <View style={{ height: Math.max(insets.top, 60) }} />
      <View
        style={[
          styles.header,
          { paddingLeft: 18 * scale, paddingRight: 34 * scale },
        ]}
      >
        <View style={styles.titleRow}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Voltar"
            hitSlop={8}
            onPress={onBack}
            style={styles.back}
          >
            <Image
              source={require("../../assets/back.png")}
              style={styles.backImage}
              tintColor={colors.ink}
            />
          </Pressable>
          <Text accessibilityRole="header" style={styles.title}>
            Treinos
          </Text>
        </View>
        <View style={[styles.logoCrop, { width: 94 * scale }]}>
          <Image
            accessibilityLabel="JW Personal Trainer"
            source={require("../../assets/logo.png")}
            style={[
              styles.logo,
              { width: 94 * scale, height: 94 * scale, top: -18 * scale },
            ]}
            contentFit="fill"
          />
        </View>
      </View>
      <View style={styles.tabsBar}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[
            styles.tabs,
            { paddingLeft: 23 * scale, paddingRight: 23 * scale },
          ]}
        >
          {filters.map((item) => (
            <Pressable
              key={item}
              accessibilityRole="tab"
              accessibilityState={{ selected: filter === item }}
              onPress={() => setFilter(item)}
              style={styles.tab}
            >
              <Text style={styles.tabText}>{item}</Text>
              {filter === item && (
                <Image
                  source={require("../../assets/selected-line.svg")}
                  style={styles.selectedLine}
                  contentFit="fill"
                />
              )}
            </Pressable>
          ))}
        </ScrollView>
      </View>
      <ScrollView
        style={styles.fill}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {visible.map((workout) => (
          <Pressable
            key={workout.id}
            accessibilityRole="button"
            accessibilityLabel={`Ver ${workout.title}`}
            onPress={() => setSelected(workout)}
            style={styles.card}
          >
            <Image
              source={workout.image}
              contentFit="cover"
              style={styles.thumb}
            />
            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>{workout.title}</Text>
              <Text style={styles.cardMeta}>{workout.category}</Text>
            </View>
            {saved.includes(workout.id) && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>Salvo</Text>
              </View>
            )}
          </Pressable>
        ))}
        {!visible.length && (
          <Text style={styles.empty}>
            {filter === "Salvos"
              ? "Você ainda não salvou nenhum treino."
              : "Nenhum treino encontrado."}
          </Text>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  screen: { flex: 1, backgroundColor: colors.white },
  header: {
    height: 68,
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  titleRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  back: { width: 37, height: 37 },
  backImage: { width: 37, height: 37, transform: [{ scaleX: -1 }] },
  title: { fontFamily: fonts.body, fontSize: 20, color: colors.ink },
  logoCrop: { width: 94, height: 52, overflow: "hidden" },
  logo: { width: 94, height: 94, top: -18 },
  tabsBar: { minHeight: 44 },
  tabs: { gap: 16, alignItems: "center" },
  tab: { minHeight: 44, justifyContent: "center" },
  tabText: { fontFamily: fonts.category, fontSize: 16, color: colors.ink },
  selectedLine: {
    position: "absolute",
    bottom: 9,
    left: 0,
    right: 0,
    height: 1,
  },
  listContent: { padding: 16, gap: 12 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.navigation,
    borderRadius: 16,
    padding: 12,
    minHeight: 44,
  },
  thumb: { width: 84, height: 84, borderRadius: 12 },
  cardText: { flex: 1 },
  cardTitle: { fontFamily: fonts.body, fontSize: 16, color: colors.white },
  cardMeta: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.white,
    opacity: 0.75,
    marginTop: 4,
  },
  badge: {
    borderWidth: 1,
    borderColor: colors.white,
    borderRadius: 50,
    paddingHorizontal: 10,
    paddingVertical: 2,
  },
  badgeText: { fontFamily: fonts.body, fontSize: 13, color: colors.white },
  empty: {
    marginTop: 40,
    textAlign: "center",
    fontFamily: fonts.body,
    fontSize: 16,
  },
});
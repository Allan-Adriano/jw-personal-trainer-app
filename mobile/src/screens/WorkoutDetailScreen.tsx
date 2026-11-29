import { useState } from "react";
import { Image } from "expo-image";
import {
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Notice } from "../components/Notice";
import {
  DETAILS_NOTE,
  SAFETY_NOTE,
  videoUrl,
  workoutDetails,
} from "../data/workoutDetails";
import { Workout } from "../data/workouts";
import { colors, fonts } from "../theme";

type Props = {
  workout: Workout;
  saved: boolean;
  onToggleSaved: () => void;
  onBack: () => void;
};

export function WorkoutDetailScreen({
  workout,
  saved,
  onToggleSaved,
  onBack,
}: Props) {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const scale = Math.min(width, 430) / 430;
  const [notice, setNotice] = useState<{
    title: string;
    message: string;
  } | null>(null);
  const { tips } = workoutDetails[workout.id];

  async function openVideo() {
    try {
      await Linking.openURL(videoUrl(workout));
    } catch {
      setNotice({
        title: "Não foi possível abrir o vídeo",
        message: "Verifique sua conexão e tente novamente.",
      });
    }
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
            Detalhe do treino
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
      <ScrollView
        style={styles.fill}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Math.max(insets.bottom, 24) },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Image
          accessibilityLabel={`Foto do treino ${workout.title}`}
          source={workout.image}
          contentFit="cover"
          style={styles.photo}
        />
        <Text accessibilityRole="header" style={styles.workoutTitle}>
          {workout.title}
        </Text>
        <Text style={styles.category}>{workout.category}</Text>

        <Pressable
          accessibilityRole="button"
          onPress={openVideo}
          style={({ pressed }) => [styles.primary, pressed && { opacity: 0.7 }]}
        >
          <Text style={styles.primaryText}>Buscar videoaula no YouTube</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={onToggleSaved}
          style={({ pressed }) => [
            styles.secondary,
            pressed && { opacity: 0.7 },
          ]}
        >
          <Text style={styles.secondaryText}>
            {saved ? "Remover dos salvos" : "Salvar treino"}
          </Text>
        </Pressable>

        <Text accessibilityRole="header" style={styles.sectionTitle}>
          Dicas e instruções
        </Text>
        {tips.map((tip, index) => (
          <View key={tip} style={styles.tipRow}>
            <Text style={styles.tipNumber}>{index + 1}.</Text>
            <Text style={styles.tipText}>{tip}</Text>
          </View>
        ))}
        <Text style={styles.note}>{SAFETY_NOTE}</Text>
        <Text style={styles.note}>{DETAILS_NOTE}</Text>
      </ScrollView>
      {notice && <Notice {...notice} onClose={() => setNotice(null)} />}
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
  content: { paddingHorizontal: 16, paddingTop: 8 },
  photo: {
    width: "100%",
    height: 260,
    borderRadius: 16,
    backgroundColor: colors.navigation,
  },
  workoutTitle: {
    fontFamily: fonts.body,
    fontSize: 22,
    color: colors.ink,
    marginTop: 16,
  },
  category: {
    fontFamily: fonts.body,
    fontSize: 15,
    color: colors.selected,
    marginTop: 2,
  },
  primary: {
    borderRadius: 8,
    padding: 12,
    backgroundColor: colors.selected,
    alignItems: "center",
    minHeight: 44,
    justifyContent: "center",
    marginTop: 20,
  },
  primaryText: { fontFamily: fonts.body, color: colors.white },
  secondary: {
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.selected,
    alignItems: "center",
    minHeight: 44,
    justifyContent: "center",
    marginTop: 12,
  },
  secondaryText: { fontFamily: fonts.body, color: colors.ink },
  sectionTitle: {
    fontFamily: fonts.body,
    fontSize: 18,
    color: colors.ink,
    marginTop: 28,
    marginBottom: 8,
  },
  tipRow: { flexDirection: "row", gap: 8, marginTop: 8 },
  tipNumber: {
    width: 22,
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 24,
    color: colors.selected,
  },
  tipText: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 24,
    color: colors.ink,
  },
  note: {
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 20,
    color: colors.ink,
    opacity: 0.7,
    marginTop: 16,
  },
});
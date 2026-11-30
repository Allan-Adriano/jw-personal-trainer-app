import { useState } from "react";
import { Image } from "expo-image";
import { Linking, Modal, Pressable, Share, Text, View } from "react-native";
import { Action, Asset, Back, Button, Gradient, Logo, Screen } from "./UI";
import { byId } from "./catalog";
import { useAppState } from "./AppState";
export function ExerciseScreen({
  id,
  completionId,
  onBack,
}: {
  id: string;
  completionId?: string;
  onBack: () => void;
}) {
  const { data, update, toggleSave } = useAppState();
  const exercise = byId(id);
  const [preview, setPreview] = useState(false);
  const [shareError, setShareError] = useState("");
  const saved = data.saved.includes(id);
  const done = !!completionId && data.completed.includes(completionId);
  const post = data.posts.find(
    (p) => p.format === "exercise" && p.exerciseId === id,
  );
  return (
    <Screen dark wallpaper>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: 17,
          marginTop: -10,
          marginBottom: 8,
        }}
      >
        <Back onPress={onBack} dark />
        <Logo width={128} white />
        <View style={{ flexDirection: "row", gap: 4 }}>
          <Action
            label={saved ? "Remover dos salvos" : "Salvar treino"}
            onPress={() => toggleSave(id)}
          >
            <Asset name="03d79" tintColor={saved ? "#b69cff" : undefined} />
          </Action>
          <Action
            label="Compartilhar exercício"
            onPress={() => {
              Share.share({
                message: `${exercise.title}\n${exercise.description}\nJW Personal Trainer`,
              }).catch(() =>
                setShareError(
                  "Não foi possível compartilhar. Tente novamente.",
                ),
              );
            }}
          >
            <Asset name="c56ef" />
          </Action>
        </View>
      </View>
      <View style={{ paddingHorizontal: 20 }}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Reproduzir demonstração do exercício"
          onPress={() => {
            if (
              post?.videoUrl ||
              (post?.uri && post?.mediaType?.startsWith("video"))
            )
              Linking.openURL(post.videoUrl || post.uri!).catch(() =>
                setPreview(true),
              );
            else setPreview(true);
          }}
          style={{
            height: 284,
            borderRadius: 20,
            borderWidth: 2,
            borderColor: "#090909",
            overflow: "hidden",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Image
            source={
              post?.uri && post.mediaType?.startsWith("image")
                ? { uri: post.uri }
                : exercise.image
            }
            style={{ position: "absolute", width: "100%", height: "100%" }}
            contentFit="cover"
          />
          <Asset name="b3cbd" />
        </Pressable>
        <Gradient
          style={{
            marginTop: 22,
            paddingHorizontal: 10,
            paddingVertical: 10,
            minHeight: 51,
          }}
        >
          <Text
            accessibilityRole="header"
            style={{
              fontFamily: "Poppins_400Regular",
              fontSize: 23,
              color: "#fff",
            }}
          >
            {post?.title ??
              (id === "supino"
                ? "Supino inclinado com halteres"
                : exercise.title)}
          </Text>
        </Gradient>
        {completionId ? (
          <View style={{ flexDirection: "row", gap: 24, marginTop: 10 }}>
            {[
              ["Series", String(exercise.sets)],
              ["Repetições", String(exercise.reps)],
              ["Tempo", `${String(exercise.minutes).padStart(2, "0")} Min`],
            ].map(([label, value]) => (
              <View key={label} style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 20,
                    fontFamily: "Inter_400Regular",
                    color: "#fff",
                    marginBottom: 4,
                  }}
                >
                  {label}
                </Text>
                <Gradient
                  style={{
                    height: 75,
                    justifyContent: "center",
                    alignItems: "center",
                    borderWidth: 1,
                    borderColor: "#14132b",
                  }}
                >
                  <Text
                    style={{
                      fontFamily: "Inter_400Regular",
                      fontSize: 23,
                      color: "#fff",
                    }}
                  >
                    {value}
                  </Text>
                </Gradient>
              </View>
            ))}
          </View>
        ) : (
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 16,
              color: "#ccc",
              lineHeight: 21,
              marginTop: 22,
              marginHorizontal: 6,
            }}
          >
            • Caso queira fazer esse exercício, é recomendado pedir ajuda ao
            personal.
          </Text>
        )}
        <Gradient
          style={{
            marginTop: 24,
            padding: 12,
            borderWidth: 2,
            borderColor: "#14132b",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 10,
              borderBottomWidth: 1,
              borderBottomColor: "#fff",
              paddingBottom: 8,
            }}
          >
            <Asset name="14706" width={34} height={36} />
            <Text
              style={{
                fontFamily: "Inter_400Regular",
                fontSize: 20,
                color: "#fff",
              }}
            >
              Como fazer o exercicio ?
            </Text>
          </View>
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 15,
              color: "#fff",
              marginTop: 12,
              lineHeight: 18,
            }}
          >
            {post?.description ?? exercise.description}
          </Text>
        </Gradient>
        <Gradient
          style={{
            marginTop: 40,
            padding: 10,
            borderWidth: 2,
            borderColor: "#14132b",
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <Asset name="261de" width={30} height={32} />
            <Text
              style={{
                fontFamily: "Inter_400Regular",
                fontSize: 24,
                color: "#fff",
              }}
            >
              Peso recomendado
            </Text>
          </View>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: 16,
            }}
          >
            {(post?.weights ?? exercise.weights).map((w, i) => (
              <View key={i} style={{ flex: 1, alignItems: "center" }}>
                <Text
                  style={{
                    fontFamily: "Inter_400Regular",
                    fontSize: 19,
                    color: "#fff",
                  }}
                >
                  {w}
                </Text>
                <Text
                  style={{
                    fontFamily: "Inter_400Regular",
                    fontSize: 17,
                    color: "#fff",
                    marginTop: 3,
                  }}
                >
                  {["Iniciante", "Intermediario", "Avançado"][i]}
                </Text>
              </View>
            ))}
          </View>
        </Gradient>
        {completionId && (
          <Button
            style={{ marginTop: 20 }}
            title={done ? "Exercício concluído ✓" : "Concluir exercício"}
            onPress={() => {
              if (!done)
                update((s) => ({
                  ...s,
                  completed: [...s.completed, completionId],
                }));
              onBack();
            }}
          />
        )}
        {!!shareError && (
          <Text style={{ color: "#ff7777", marginTop: 12 }}>{shareError}</Text>
        )}
      </View>
      <Modal
        visible={preview}
        transparent
        onRequestClose={() => setPreview(false)}
        animationType="fade"
      >
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            padding: 24,
            backgroundColor: "#000b",
          }}
        >
          <View
            style={{ backgroundColor: "#fff", padding: 22, borderRadius: 18 }}
          >
            <Text
              style={{
                fontFamily: "Montserrat_700Bold",
                fontSize: 20,
                marginBottom: 14,
              }}
            >
              {exercise.title}
            </Text>
            <Image
              source={exercise.image}
              style={{ height: 220, borderRadius: 12 }}
              contentFit="cover"
            />
            <Text style={{ fontFamily: "Poppins_400Regular", marginTop: 16 }}>
              {exercise.description}
            </Text>
            <Text
              style={{
                fontFamily: "Poppins_400Regular",
                fontSize: 12,
                color: "#555",
                marginVertical: 16,
              }}
            >
              O design contém uma imagem deste exercício. Um vídeo poderá ser
              aberto quando houver uma URL cadastrada pelo instrutor.
            </Text>
            <Button
              title="Voltar ao exercício"
              onPress={() => setPreview(false)}
            />
          </View>
        </View>
      </Modal>
    </Screen>
  );
}

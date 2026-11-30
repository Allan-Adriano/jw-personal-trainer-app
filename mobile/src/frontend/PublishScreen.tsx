import { useState } from "react";
import { Image } from "expo-image";
import { Pressable, Text, TextInput, View } from "react-native";
import { Asset, Button, Field, Screen } from "./UI";
import { SelectField } from "./SelectField";
import { exercises } from "./catalog";
import { useAppState } from "./AppState";
import { LocalMedia, mediaValidation, pickLocalMedia } from "./media";
import { Notice } from "../components/Notice";
export function PublishScreen() {
  const { update } = useAppState();
  const [format, setFormat] = useState<"post" | "exercise">("post");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [exerciseId, setExerciseId] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [weights, setWeights] = useState(["", "", ""]);
  const [media, setMedia] = useState<LocalMedia | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  async function selectMedia() {
    try {
      const file = await pickLocalMedia();
      if (!file) return;
      const message = mediaValidation(file);
      if (message) {
        setError(message);
        return;
      }
      setMedia(file);
      setError("");
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Não foi possível abrir o seletor.",
      );
    }
  }
  function publish() {
    if (!title.trim()) return setError("Adicione um título.");
    if (!description.trim()) return setError("Adicione uma descrição.");
    if (!exerciseId) return setError("Selecione o treino relacionado.");
    if (!media && !videoUrl.trim())
      return setError("Escolha um arquivo ou informe a URL do vídeo.");
    if (
      videoUrl &&
      !/^https:\/\/(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)[\w-]+/.test(
        videoUrl,
      )
    )
      return setError("Informe uma URL HTTPS válida do YouTube.");
    if (
      format === "exercise" &&
      weights.some((v) => !v.trim() || !/^\d+(\s*-\s*\d+)?$/.test(v.trim()))
    )
      return setError("Informe os pesos em kg (exemplo: 5 - 10).");
    update((s) => ({
      ...s,
      posts: [
        {
          id: `post-${Date.now()}`,
          title: title.trim(),
          description: description.trim(),
          exerciseId,
          format,
          uri: media?.uri,
          mediaType: media?.mime,
          videoUrl: videoUrl.trim() || undefined,
          weights:
            format === "exercise"
              ? weights.map((w) => `${w.trim()} Kg`)
              : undefined,
        },
        ...s.posts,
      ],
    }));
    setTitle("");
    setDescription("");
    setExerciseId("");
    setVideoUrl("");
    setMedia(null);
    setWeights(["", "", ""]);
    setError("");
    setSuccess(true);
  }
  return (
    <Screen>
      <Text
        accessibilityRole="header"
        style={{
          fontFamily: "Montserrat_700Bold",
          fontSize: 36,
          marginLeft: 18,
          marginBottom: format === "post" ? 25 : 4,
        }}
      >
        {format === "post" ? "Criar post" : "Criar Treino"}
      </Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Escolher arquivo"
        onPress={selectMedia}
        style={{
          alignSelf: "center",
          width: 286,
          minHeight: format === "post" ? 260 : 217,
          borderRadius: 27,
          borderWidth: 1,
          borderColor: "#aaa",
          backgroundColor: "#d9d9d9",
          padding: 25,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {media?.mime.startsWith("image") ? (
          <Image
            source={{ uri: media.uri }}
            style={{ width: 236, height: 150, borderRadius: 14 }}
            contentFit="contain"
          />
        ) : (
          <Asset name="b414f" />
        )}
        <Text
          style={{
            fontFamily: "AndadaPro_400Regular",
            fontSize: 16,
            textAlign: "center",
            marginTop: 20,
          }}
        >
          {media ? media.name : "Escolha um arquivo ou arraste\ne solte-o aqui"}
        </Text>
        <Text
          style={{
            fontFamily: "AndadaPro_400Regular",
            fontSize: 14,
            lineHeight: 16,
            textAlign: "center",
            marginTop: 20,
          }}
        >
          Recomendamos o uso de arquivos de alta qualidade no formato .jpg
          arquivos com menos de 20 MB ou no formato .mp4 arquivos com menos de
          200 MB.
        </Text>
      </Pressable>
      {format === "exercise" && (
        <View style={{ width: 286, alignSelf: "center", marginTop: 14 }}>
          <Text
            style={{
              fontFamily: "AndadaPro_400Regular",
              fontSize: 15,
              marginBottom: 4,
            }}
          >
            URL do vídeo (youtube)
          </Text>
          <TextInput
            accessibilityLabel="URL do vídeo"
            placeholder="Copiar URL aqui"
            value={videoUrl}
            onChangeText={setVideoUrl}
            autoCapitalize="none"
            keyboardType="url"
            style={{
              backgroundColor: "#d9d9d9",
              borderRadius: 30,
              paddingHorizontal: 16,
              paddingVertical: 10,
              borderWidth: 1,
              borderColor: "#aaa",
              fontFamily: "AndadaPro_400Regular",
            }}
          />
        </View>
      )}
      <View
        style={{
          paddingHorizontal: 31,
          paddingTop: format === "post" ? 35 : 24,
        }}
      >
        <Text
          style={{
            fontFamily: "AndadaPro_400Regular",
            fontSize: 15,
            marginBottom: 6,
          }}
        >
          Formato
        </Text>
        <SelectField
          label="Formato"
          value={format}
          options={[
            { label: "Postagem", value: "post" },
            { label: "Exercício", value: "exercise" },
          ]}
          onChange={(v) => setFormat(v as "post" | "exercise")}
        />
        <View style={{ marginTop: 20 }}>
          <Field
            label="Titulo"
            placeholder="Adicione um título"
            value={title}
            onChangeText={setTitle}
          />
          <Field
            label="Descrição"
            placeholder="Adicione uma descrição detalhada"
            value={description}
            onChangeText={setDescription}
            multiline
            style={{ minHeight: 82, textAlignVertical: "top" }}
          />
        </View>
        <Text
          style={{
            fontFamily: "AndadaPro_400Regular",
            fontSize: 15,
            marginBottom: 6,
          }}
        >
          {format === "post" ? "Treino Relacionado" : "Exercício relacionado"}
        </Text>
        <SelectField
          label="Treino Relacionado"
          placeholder="Selecione o treino relacionado ao post"
          value={exerciseId}
          options={exercises.map((e) => ({ value: e.id, label: e.title }))}
          onChange={setExerciseId}
        />
        {format === "exercise" && (
          <>
            <Text
              style={{
                fontFamily: "AndadaPro_400Regular",
                fontSize: 15,
                marginTop: 18,
                marginBottom: 8,
              }}
            >
              Peso indicado(em kg)
            </Text>
            <View style={{ flexDirection: "row", gap: 15 }}>
              {["Iniciante", "Intermediário", "Avançado"].map((w, i) => (
                <TextInput
                  key={w}
                  accessibilityLabel={`Peso ${w}`}
                  placeholder={w}
                  value={weights[i]}
                  onChangeText={(v) =>
                    setWeights((s) => s.map((x, k) => (k === i ? v : x)))
                  }
                  keyboardType="numbers-and-punctuation"
                  style={{
                    backgroundColor: "#d9d9d9",
                    borderRadius: 15,
                    borderWidth: 1,
                    borderColor: "#aaa",
                    flex: 1,
                    padding: 11,
                    fontSize: 12,
                    fontFamily: "AndadaPro_400Regular",
                  }}
                />
              ))}
            </View>
          </>
        )}
        {!!error && (
          <Text
            accessibilityRole="alert"
            style={{
              color: "#c00",
              fontFamily: "Poppins_400Regular",
              fontSize: 13,
              marginTop: 15,
            }}
          >
            {error}
          </Text>
        )}
        <Button
          title="Publicar"
          onPress={publish}
          style={{ marginTop: 28, alignSelf: "center", width: 275 }}
        />
      </View>
      {success && (
        <Notice
          title="Publicado na prévia"
          message="O conteúdo foi salvo neste aparelho e aparece em Conta > Meus Posts. Nenhum arquivo foi enviado ao servidor."
          onClose={() => setSuccess(false)}
        />
      )}
    </Screen>
  );
}

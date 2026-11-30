import { useEffect, useState } from "react";
import { Image } from "expo-image";
import {
  Keyboard,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";
import { Asset, Back, Empty, Logo, Screen } from "./UI";
import { byId, discoverTiles, exercises, normalize } from "./catalog";
import { useAppState } from "./AppState";
export function SearchScreen({
  onExercise,
  initialQuery = "",
}: {
  onExercise: (id: string) => void;
  initialQuery?: string;
}) {
  const { data, update, toggleSave } = useAppState();
  const [query, setQuery] = useState(initialQuery);
  const [mode, setMode] = useState<"discover" | "input" | "results">(
    initialQuery ? "results" : "discover",
  );
  const [slide, setSlide] = useState(0);
  const { width } = useWindowDimensions();
  const w = Math.min(width, 430);
  useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery);
      setMode("results");
    }
  }, [initialQuery]);
  function search(text = query) {
    const value = text.trim();
    if (!value) return;
    setQuery(value);
    setMode("results");
    Keyboard.dismiss();
    update((s) => ({
      ...s,
      history: [value, ...s.history.filter((h) => h !== value)].slice(0, 8),
    }));
  }
  const suggestions = [
    "Treino",
    "Treino de perna",
    "Treino em casa",
    "Treino de costa",
    "Treino de peito",
  ].filter((v) => normalize(v).includes(normalize(query)));
  const matchingTiles = discoverTiles.filter((t) => {
    const q = normalize(query).replace(/^treino(s)?( de)? ?/, "");
    return (
      !q ||
      q === "treino" ||
      normalize(t.label).includes(q) ||
      normalize(byId(t.id).title).includes(q) ||
      (q === "casa" && t.label === "Em casa")
    );
  });
  const exerciseQuery = normalize(query).replace(/^treino(s)?( de)? ?/, "");
  const filtered = matchingTiles.length
    ? matchingTiles
    : exercises
        .filter((e) =>
          normalize(`${e.title} ${e.category}`).includes(exerciseQuery),
        )
        .map((e) => ({
          id: e.id,
          label: e.title,
          image: e.image,
          height: 300,
        }));
  const searchInput = (
    <TextInput
      accessibilityLabel="Procure treinos"
      placeholder="Procure treinos"
      placeholderTextColor="#aaa"
      value={query}
      onChangeText={setQuery}
      onFocus={() => setMode("input")}
      onSubmitEditing={() => search()}
      autoFocus={mode === "input"}
      returnKeyType="search"
      style={{
        flex: 1,
        fontFamily: "AndadaPro_400Regular",
        fontSize: 16,
        color: "#fff",
        paddingVertical: 10,
        paddingHorizontal: mode === "input" ? 4 : 0,
      }}
    />
  );
  if (mode === "input")
    return (
      <Screen scroll={false}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 8,
            marginHorizontal: 7,
            marginTop: -8,
          }}
        >
          <View
            style={{
              backgroundColor: "#191919",
              borderRadius: 13,
              paddingHorizontal: 12,
              flex: 1,
              borderWidth: 2,
              borderColor: "#aaa",
              height: 47,
              justifyContent: "center",
            }}
          >
            {searchInput}
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              setMode("discover");
              setQuery("");
              Keyboard.dismiss();
            }}
            style={{ padding: 8 }}
          >
            <Text
              style={{
                fontFamily: "AndadaPro_400Regular",
                fontWeight: "bold",
                fontSize: 18,
              }}
            >
              Cancelar
            </Text>
          </Pressable>
        </View>
        <ScrollView keyboardShouldPersistTaps="handled" style={{ flex: 1 }}>
          {query.trim()
            ? suggestions.map((text) => (
                <Pressable
                  key={text}
                  accessibilityRole="button"
                  onPress={() => search(text)}
                  style={{
                    flexDirection: "row",
                    gap: 12,
                    paddingHorizontal: 18,
                    minHeight: 38,
                    alignItems: "center",
                  }}
                >
                  <Asset name="98f05" tintColor="#000" />
                  <Text
                    style={{ fontFamily: "AndadaPro_400Regular", fontSize: 17 }}
                  >
                    {text}
                  </Text>
                </Pressable>
              ))
            : data.history.map((h) => (
                <View
                  key={h}
                  style={{
                    flexDirection: "row",
                    gap: 14,
                    alignItems: "center",
                    padding: 14,
                  }}
                >
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => search(h)}
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 15,
                      flex: 1,
                    }}
                  >
                    <Image
                      source={require("../../assets/figma/6e2b2.png")}
                      style={{ width: 127, height: 103, borderRadius: 20 }}
                      contentFit="cover"
                    />
                    <Text
                      style={{
                        fontFamily: "AndadaPro_400Regular",
                        fontSize: 18,
                        fontWeight: "bold",
                        flex: 1,
                      }}
                    >
                      {h}
                    </Text>
                  </Pressable>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Remover ${h} do histórico`}
                    onPress={() =>
                      update((s) => ({
                        ...s,
                        history: s.history.filter((v) => v !== h),
                      }))
                    }
                    style={{ padding: 10 }}
                  >
                    <Text>x</Text>
                  </Pressable>
                </View>
              ))}
          {query.trim() && !suggestions.length && (
            <Pressable
              accessibilityRole="button"
              onPress={() => search()}
              style={{ padding: 20 }}
            >
              <Text>Buscar “{query}”</Text>
            </Pressable>
          )}
        </ScrollView>
      </Screen>
    );
  return (
    <Screen>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 10,
          marginHorizontal: 16,
          marginTop: mode === "discover" ? -3 : 0,
          marginBottom: mode === "discover" ? 29 : 7,
        }}
      >
        {mode === "results" && (
          <Back
            onPress={() => {
              setMode("discover");
              setQuery("");
            }}
          />
        )}
        <View
          style={{
            backgroundColor: "#191919",
            height: 47,
            borderRadius: 13,
            paddingHorizontal: 9,
            flex: 1,
            flexDirection: "row",
            alignItems: "center",
            gap: 9,
          }}
        >
          {mode === "discover" && <Asset name="98f05" />}
          {searchInput}
          {mode === "discover" && <Logo white width={58} />}
        </View>
        {mode === "results" && <Logo width={58} />}
      </View>
      {mode === "discover" ? (
        <>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(e) =>
              setSlide(Math.round(e.nativeEvent.contentOffset.x / w))
            }
          >
            {[
              {
                img: require("../../assets/figma/30e7c.png"),
                title: "Treino de Perna",
              },
              {
                img: require("../../assets/figma/13afe.png"),
                title: "Treino de Braços",
              },
              {
                img: require("../../assets/figma/fa3df.png"),
                title: "Treino de Costas",
              },
            ].map((b, i) => (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={b.title}
                key={i}
                onPress={() => search(b.title)}
                style={{ width: w, height: 392, justifyContent: "flex-end" }}
              >
                <Image
                  source={b.img}
                  style={{ position: "absolute", width: w, height: 392 }}
                  contentFit="cover"
                />
                <View
                  style={{
                    paddingHorizontal: 24,
                    paddingBottom: 30,
                    backgroundColor: "#0002",
                  }}
                >
                  <Text
                    style={{
                      fontFamily: "AndadaPro_400Regular",
                      color: "#fff",
                      fontSize: 16,
                    }}
                  >
                    Dicas e exercícios
                  </Text>
                  <Text
                    style={{
                      fontFamily: "AndadaPro_400Regular",
                      fontWeight: "bold",
                      color: "#fff",
                      fontSize: 25,
                    }}
                  >
                    {b.title}
                  </Text>
                </View>
              </Pressable>
            ))}
          </ScrollView>
          <View
            style={{
              flexDirection: "row",
              gap: 10,
              justifyContent: "center",
              paddingVertical: 14,
            }}
          >
            {[0, 1, 2].map((i) => (
              <Pressable
                key={i}
                accessibilityRole="button"
                accessibilityLabel={`Mostrar destaque ${i + 1}`}
                onPress={() => {
                  setSlide(i);
                  search(
                    ["Treino de Perna", "Treino de Braços", "Treino de Costas"][
                      i
                    ],
                  );
                }}
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 10,
                  backgroundColor: i === slide ? "#000" : "#777",
                }}
              />
            ))}
          </View>
          <View style={{ padding: 20, paddingTop: 4 }}>
            <Text style={{ fontSize: 12, fontFamily: "Inter_400Regular" }}>
              Explore os treinos em destaque
            </Text>
            <Text style={{ fontFamily: "Inter_700Bold", fontSize: 20 }}>
              Exercícios para o seu treino
            </Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 8, gap: 18 }}
          >
            {[
              {
                image: require("../../assets/figma/fa3df.png"),
                second: require("../../assets/figma/ae491.png"),
                label:
                  "Melhores treinos de costas para hipertrofia com foco em largura e densidade.",
                id: "pulley",
              },
              {
                image: require("../../assets/figma/65225.png"),
                label: "Melhores exercícios para seu treino",
                id: "voador",
              },
            ].map((p, i) => (
              <Pressable
                accessibilityRole="button"
                key={i}
                onPress={() => onExercise(p.id)}
                style={{ width: 350 }}
              >
                <View
                  style={{
                    flexDirection: "row",
                    height: 162,
                    borderRadius: 20,
                    overflow: "hidden",
                  }}
                >
                  <Image
                    source={p.image}
                    style={{ flex: 1 }}
                    contentFit="cover"
                  />
                  {p.second && (
                    <Image
                      source={p.second}
                      style={{ width: 108 }}
                      contentFit="cover"
                    />
                  )}
                </View>
                <Text
                  style={{
                    fontFamily: "Inter_700Bold",
                    fontSize: 12,
                    marginTop: 10,
                    paddingHorizontal: 9,
                  }}
                >
                  {p.label}
                </Text>
                <Text
                  style={{
                    fontFamily: "Inter_400Regular",
                    fontSize: 8,
                    padding: 9,
                  }}
                >
                  JW PERSONAL TRAINER
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </>
      ) : (
        <>
          <View
            style={{
              flexDirection: "row",
              gap: 20,
              paddingHorizontal: 16,
              marginBottom: 10,
            }}
          >
            {[
              {
                label: "Em casa",
                img: require("../../assets/figma/2a397.png"),
                color: "#121738",
              },
              {
                label: "velocidade",
                img: require("../../assets/figma/a6165.png"),
                color: "#941f22",
              },
            ].map((t) => (
              <Pressable
                key={t.label}
                accessibilityRole="button"
                onPress={() => search(t.label)}
                style={{
                  flex: 1,
                  flexDirection: "row",
                  height: 51,
                  borderRadius: 12,
                  overflow: "hidden",
                  backgroundColor: t.color,
                }}
              >
                <Image
                  source={t.img}
                  contentFit="cover"
                  style={{ width: "50%" }}
                />
                <Text
                  style={{
                    color: "#fff",
                    alignSelf: "center",
                    padding: 8,
                    fontFamily: "AndadaPro_400Regular",
                    fontSize: 16,
                  }}
                >
                  {t.label}
                </Text>
              </Pressable>
            ))}
          </View>
          <View
            style={{ flexDirection: "row", paddingHorizontal: 16, gap: 23 }}
          >
            {[0, 1].map((column) => (
              <View key={column} style={{ flex: 1 }}>
                {filtered
                  .filter((_, i) => i % 2 === column)
                  .map((tile, i) => (
                    <View key={tile.label} style={{ marginBottom: 8 }}>
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={`Ver ${tile.label}`}
                        onPress={() => onExercise(tile.id)}
                      >
                        <Image
                          source={tile.image}
                          contentFit="cover"
                          style={{ height: tile.height, borderRadius: 17 }}
                        />
                      </Pressable>
                      <View
                        style={{ flexDirection: "row", alignItems: "center" }}
                      >
                        <Text
                          style={{
                            fontFamily: "AndadaPro_400Regular",
                            fontWeight: "bold",
                            fontSize: 14,
                            flex: 1,
                          }}
                        >
                          {tile.label}
                        </Text>
                        <Pressable
                          accessibilityRole="button"
                          accessibilityLabel={`Detalhes de ${tile.label}`}
                          onPress={() => onExercise(tile.id)}
                          style={{ paddingHorizontal: 4 }}
                        >
                          <Text style={{ fontSize: 22 }}>···</Text>
                        </Pressable>
                        <Pressable
                          accessibilityRole="button"
                          accessibilityLabel={`${data.saved.includes(tile.id) ? "Remover" : "Salvar"} ${tile.label}`}
                          onPress={() => toggleSave(tile.id)}
                          style={{ padding: 3 }}
                        >
                          <Image
                            source={require("../../assets/figma/ca339.png")}
                            tintColor={
                              data.saved.includes(tile.id) ? "#581c87" : "#000"
                            }
                            style={{ width: 24, height: 24 }}
                          />
                        </Pressable>
                      </View>
                    </View>
                  ))}
              </View>
            ))}
          </View>
          {!filtered.length && (
            <Empty text="Nenhum treino encontrado. Tente outra busca." />
          )}
        </>
      )}
    </Screen>
  );
}

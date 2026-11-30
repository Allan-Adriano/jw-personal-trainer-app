import { useState } from "react";
import { Image } from "expo-image";
import {
  Linking,
  Modal,
  Pressable,
  ScrollView,
  Share,
  Text,
  View,
} from "react-native";
import { Asset, Button, Logo, Screen } from "./UI";
import { byId } from "./catalog";
import { Post } from "./AppState";
import { useAppState } from "./AppState";
export type AccountDestination =
  | "edit"
  | "plans"
  | "progress"
  | "challenges"
  | "help"
  | "settings"
  | "appointments"
  | "students"
  | "finance"
  | "availability";
export function ProfileScreen({
  onOpen,
  onSearch,
  onExercise,
  onSignOut,
}: {
  onOpen: (d: AccountDestination) => void;
  onSearch: () => void;
  onExercise: (id: string) => void;
  onSignOut: () => void;
}) {
  const { data, role } = useAppState();
  const profile = data.profiles[role];
  const trainer = role === "trainer";
  const [menu, setMenu] = useState(false);
  const [section, setSection] = useState<"posts" | "saved">(
    trainer ? "posts" : "saved",
  );
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [shareError, setShareError] = useState("");
  const options: {
    label: string;
    icon: string;
    destination?: AccountDestination;
    signOut?: boolean;
  }[] = trainer
    ? [
        { label: "Minha Conta", icon: "ecf4a", destination: "edit" },
        {
          label: "Gestão de Alunos e Matriculas",
          icon: "ef706",
          destination: "students",
        },
        { label: "Financeiro e Planos", icon: "0cf62", destination: "finance" },
        {
          label: "Segurança e Privacidade",
          icon: "12db4",
          destination: "settings",
        },
        {
          label: "Configuração de Treinos",
          icon: "ad4af",
          destination: "plans",
        },
        { label: "Notificações", icon: "f2f99", destination: "settings" },
        { label: "Sair", icon: "2854b", signOut: true },
      ]
    : [
        { label: "Minha Conta", icon: "ecf4a", destination: "edit" },
        { label: "Meus plano de Treino", icon: "ad4af", destination: "plans" },
        {
          label: "Histórico de Evolução",
          icon: "9a71f",
          destination: "progress",
        },
        {
          label: "Desafios e Conquistas",
          icon: "c1339",
          destination: "challenges",
        },
        { label: "Ajuda e Suporte", icon: "8b2fe", destination: "help" },
        {
          label: "Configurações Avançadas",
          icon: "f7f9c",
          destination: "settings",
        },
        { label: "Sair", icon: "2854b", signOut: true },
      ];
  const cards =
    section === "saved"
      ? data.saved.map((id) => ({
          id,
          exerciseId: id,
          post: undefined as Post | undefined,
        }))
      : [
          {
            id: "sample",
            exerciseId: "pulley",
            post: undefined as Post | undefined,
          },
          ...data.posts.map((post) => ({
            id: post.id,
            exerciseId: post.exerciseId,
            post,
          })),
        ];
  return (
    <Screen>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 15,
          paddingHorizontal: 12,
        }}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Procure treinos"
          onPress={onSearch}
          style={{
            height: 47,
            borderRadius: 13,
            backgroundColor: "#1a1a1a",
            flex: 1,
            flexDirection: "row",
            alignItems: "center",
            gap: 12,
            paddingHorizontal: 15,
          }}
        >
          <Asset name="98f05" />
          <Text
            style={{
              fontFamily: "AndadaPro_400Regular",
              fontSize: 16,
              color: "#fff",
            }}
          >
            Procure treinos
          </Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Abrir configurações da conta"
          onPress={() => setMenu(true)}
          style={{ width: 48, alignItems: "center", paddingVertical: 8 }}
        >
          <Asset name="ef2a3" />
        </Pressable>
      </View>
      <View style={{ alignItems: "center", marginTop: 34 }}>
        <View
          style={{
            width: 177,
            height: 177,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Asset name="e5398" />
          <View style={{ position: "absolute", left: 43, top: 41 }}>
            <Asset name="13b39" />
          </View>
        </View>
        <Text
          accessibilityRole="header"
          style={{
            fontFamily: "Montserrat_700Bold",
            fontSize: 48,
            color: "#000",
            marginTop: 0,
          }}
        >
          {profile.name}
        </Text>
        <Text
          style={{
            fontFamily: "Montserrat_700Bold",
            fontSize: 14,
            color: "#000",
            marginTop: 12,
          }}
        >
          {profile.handle}
        </Text>
        <View style={{ flexDirection: "row", gap: 12, marginTop: 29 }}>
          {[
            {
              label: "Compartilhar",
              action: () =>
                Share.share({
                  message: `${profile.name} ${profile.handle}\nJW Personal Trainer`,
                }).catch(() => setShareError("Não foi possível compartilhar.")),
            },
            { label: "Editar perfil", action: () => onOpen("edit") },
          ].map((b) => (
            <Pressable
              key={b.label}
              accessibilityRole="button"
              onPress={b.action}
              style={{
                backgroundColor: "#d9d9d9",
                borderRadius: 15,
                width: 132,
                height: 49,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text style={{ fontFamily: "Montserrat_700Bold", fontSize: 14 }}>
                {b.label}
              </Text>
            </Pressable>
          ))}
        </View>
        {!!shareError && (
          <Text style={{ color: "#b00", padding: 10 }}>{shareError}</Text>
        )}
      </View>
      <View
        style={{
          flexDirection: "row",
          marginTop: 25,
          marginHorizontal: 32,
          borderBottomWidth: trainer ? 0 : 1,
          borderColor: "#000",
          justifyContent: trainer ? "space-around" : "center",
          paddingBottom: 5,
        }}
      >
        {trainer ? (
          <>
            {(["posts", "saved"] as const).map((s) => (
              <Pressable
                key={s}
                accessibilityRole="tab"
                accessibilityState={{ selected: section === s }}
                onPress={() => setSection(s)}
                style={{
                  borderBottomWidth: section === s ? 2 : 0,
                  paddingBottom: 5,
                }}
              >
                <Text
                  style={{ fontFamily: "Montserrat_500Medium", fontSize: 16 }}
                >
                  {s === "posts" ? "Meus Posts" : "Salvos"}
                </Text>
              </Pressable>
            ))}
          </>
        ) : (
          <Text style={{ fontFamily: "Montserrat_500Medium", fontSize: 16 }}>
            Salvos
          </Text>
        )}
      </View>
      <View
        style={{
          flexDirection: "row",
          paddingHorizontal: 16,
          paddingTop: 8,
          gap: 17,
        }}
      >
        {[0, 1].map((column) => (
          <View key={column} style={{ flex: 1 }}>
            {cards
              .filter((_, i) => i % 2 === column)
              .map((card, i) => {
                const id = card.exerciseId;
                return (
                  <Pressable
                    key={card.id}
                    accessibilityRole="button"
                    accessibilityLabel={
                      card.post
                        ? `Ver publicação ${card.post.title}`
                        : `Ver salvo ${byId(id).title}`
                    }
                    onPress={() =>
                      card.post ? setSelectedPost(card.post) : onExercise(id)
                    }
                    style={{ marginBottom: 24 }}
                  >
                    <Image
                      source={
                        card.post?.uri &&
                        card.post.mediaType?.startsWith("image")
                          ? { uri: card.post.uri }
                          : byId(id).image
                      }
                      style={{
                        height: column === 0 ? 231 : 330,
                        borderRadius: 16,
                      }}
                      contentFit="cover"
                    />
                    <Text
                      style={{
                        position: "absolute",
                        bottom: 8,
                        right: 10,
                        color: "#fff",
                        fontSize: 25,
                      }}
                    >
                      ···
                    </Text>
                  </Pressable>
                );
              })}
          </View>
        ))}
      </View>
      {section === "saved" && !data.saved.length && (
        <Text
          style={{
            textAlign: "center",
            fontFamily: "Poppins_400Regular",
            padding: 20,
          }}
        >
          Os exercícios que você salvar aparecerão aqui.
        </Text>
      )}
      <View style={{ paddingHorizontal: 24, gap: 12 }}>
        <Pressable
          accessibilityRole="button"
          onPress={() => onOpen("appointments")}
        >
          <Text
            style={{
              fontFamily: "Poppins_400Regular",
              color: "#121738",
              textDecorationLine: "underline",
              padding: 10,
            }}
          >
            Meus agendamentos
          </Text>
        </Pressable>
        {trainer && (
          <Pressable
            accessibilityRole="button"
            onPress={() => onOpen("availability")}
          >
            <Text
              style={{
                fontFamily: "Poppins_400Regular",
                color: "#121738",
                textDecorationLine: "underline",
                padding: 10,
              }}
            >
              Disponibilidade do profissional
            </Text>
          </Pressable>
        )}
      </View>
      <Modal
        visible={!!selectedPost}
        animationType="slide"
        onRequestClose={() => setSelectedPost(null)}
      >
        <Screen>
          <View style={{ padding: 24, gap: 16 }}>
            <Button
              light
              title="Voltar às publicações"
              onPress={() => setSelectedPost(null)}
            />
            {selectedPost && (
              <>
                <Text
                  accessibilityRole="header"
                  style={{ fontFamily: "Montserrat_700Bold", fontSize: 26 }}
                >
                  {selectedPost.title}
                </Text>
                <Image
                  source={
                    selectedPost.uri &&
                    selectedPost.mediaType?.startsWith("image")
                      ? { uri: selectedPost.uri }
                      : byId(selectedPost.exerciseId).image
                  }
                  contentFit="contain"
                  style={{ height: 300, borderRadius: 16 }}
                />
                <Text
                  style={{ fontFamily: "Poppins_400Regular", fontSize: 16 }}
                >
                  {selectedPost.description}
                </Text>
                {(selectedPost.videoUrl ||
                  selectedPost.mediaType?.startsWith("video")) && (
                  <Button
                    title="Abrir vídeo"
                    onPress={() => {
                      const uri = selectedPost.videoUrl || selectedPost.uri;
                      if (uri)
                        Linking.openURL(uri).catch(() =>
                          setShareError("Não foi possível abrir o vídeo."),
                        );
                    }}
                  />
                )}
                <Button
                  title="Ver exercício relacionado"
                  onPress={() => {
                    onExercise(selectedPost.exerciseId);
                    setSelectedPost(null);
                  }}
                />
              </>
            )}
          </View>
        </Screen>
      </Modal>
      <Modal
        visible={menu}
        transparent
        animationType="fade"
        onRequestClose={() => setMenu(false)}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: "#000b",
            justifyContent: "flex-start",
            paddingTop: 107,
          }}
        >
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Fechar configurações"
            onPress={() => setMenu(false)}
            style={{ position: "absolute", inset: 0 }}
          />
          <ScrollView
            style={{
              width: "79%",
              maxWidth: 340,
              alignSelf: "flex-end",
              maxHeight: "90%",
            }}
            contentContainerStyle={{ paddingBottom: 16 }}
          >
            <View
              style={{
                height: 198,
                borderTopLeftRadius: 15,
                borderTopRightRadius: 15,
                overflow: "hidden",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Image
                source={require("../../assets/figma/01a9d.png")}
                style={{ position: "absolute", width: "100%", height: 203 }}
                contentFit="cover"
              />
              <Logo white width={215} />
            </View>
            {options.map((o, i) => (
              <Pressable
                key={o.label}
                accessibilityRole="button"
                onPress={() => {
                  setMenu(false);
                  if (o.signOut) onSignOut();
                  else if (o.destination) onOpen(o.destination);
                }}
                style={{
                  marginBottom: 10,
                  backgroundColor: "#1e1e1e",
                  height: 55,
                  borderRadius: 15,
                  borderTopLeftRadius: i === 0 ? 0 : 15,
                  borderTopRightRadius: i === 0 ? 0 : 15,
                  flexDirection: "row",
                  alignItems: "center",
                  paddingHorizontal: 13,
                  gap: 16,
                }}
              >
                <Asset name={o.icon} width={29} height={30} />
                <Text
                  style={{
                    fontFamily: "Montserrat_700Bold",
                    fontSize: 14,
                    color: o.signOut ? "#f00" : "#fff",
                    flex: 1,
                  }}
                >
                  {o.label}
                </Text>
                <Asset name="51733" />
              </Pressable>
            ))}
          </ScrollView>
        </View>
      </Modal>
    </Screen>
  );
}

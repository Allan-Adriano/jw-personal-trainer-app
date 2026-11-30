import { ComponentRef, useEffect, useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Share,
  Text,
  TextInput,
  View,
} from "react-native";
import { Asset, Logo, Screen } from "./UI";
import { useAppState } from "./AppState";
const sample =
  "Lorem ipsum dolor sit amet. Qui dolores illum qui aliquam rerum in nihil tenetur sit porro animi et odit obcaecati sit saepe blanditiis eos error quam. Et quia tenetur non temporibus quis est earum dolorem qui voluptatibus fugit in voluptates laborum ut ipsa rerum et dolorem ratione. Ea consequatur omnis in magnam explicabo non soluta voluptatum! Sed consequatur iste et officia sunt id praesentium alias.";
export function ChatScreen() {
  const { data, update } = useAppState();
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [error, setError] = useState("");
  const list = useRef<ComponentRef<typeof ScrollView>>(null);
  useEffect(() => {
    if (data.messages.length) list.current?.scrollToEnd({ animated: true });
  }, [data.messages.length]);
  function send() {
    const text = draft.trim();
    if (!text) return;
    update((s) => ({
      ...s,
      messages: [
        ...s.messages,
        {
          id: `message-${Date.now()}`,
          text,
          own: true,
          time: new Date().toLocaleTimeString("pt-BR", {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ],
    }));
    setDraft("");
    setExpanded(true);
  }
  return (
    <Screen scroll={false}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 16,
            justifyContent: "space-between",
          }}
        >
          <Text
            accessibilityRole="header"
            style={{ fontFamily: "Montserrat_700Bold", fontSize: 36 }}
          >
            Mensagens
          </Text>
          <Logo width={64} />
        </View>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            backgroundColor: "#1a1a1a",
            borderRadius: 13,
            height: 47,
            margin: 16,
            marginTop: 12,
            paddingHorizontal: 9,
          }}
        >
          <Asset name="98f05" />
          <TextInput
            accessibilityLabel="Procurar conversas"
            placeholder="Procurar conversas"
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
        <ScrollView
          ref={list}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            paddingHorizontal: 9,
            paddingTop: 31,
            paddingBottom: 20,
          }}
          style={{ flex: 1 }}
        >
          {(!query ||
            `@guest021391 Titulo aleatorio ${sample}`
              .toLowerCase()
              .includes(query.toLowerCase())) && (
            <View>
              <View
                style={{ flexDirection: "row", gap: 7, alignItems: "center" }}
              >
                <View
                  style={{
                    backgroundColor: "#121738",
                    width: 25,
                    height: 25,
                    borderRadius: 25,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Asset name="9253e" width={14} height={15} />
                </View>
                <Text
                  style={{ fontFamily: "Montserrat_700Bold", fontSize: 10 }}
                >
                  @guest021391
                </Text>
              </View>
              <Text
                style={{
                  fontFamily: "Montserrat_700Bold",
                  fontSize: 12,
                  marginTop: 8,
                }}
              >
                Titulo aleatorio
              </Text>
              <Text
                style={{
                  fontFamily: "Montserrat_400Regular",
                  fontSize: 12,
                  lineHeight: 15,
                  marginTop: 8,
                }}
              >
                {sample}
              </Text>
              <View style={{ flexDirection: "row", gap: 8, marginTop: 10 }}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Ver comentários"
                  onPress={() => setExpanded(!expanded)}
                  style={{
                    borderRadius: 30,
                    paddingHorizontal: 9,
                    paddingVertical: 3,
                    backgroundColor: "#121738",
                    flexDirection: "row",
                    gap: 5,
                    alignItems: "center",
                  }}
                >
                  <Asset name="8b2fe" width={12} height={12} />
                  <Text
                    style={{
                      fontFamily: "Montserrat_400Regular",
                      fontSize: 12,
                      color: "#fff",
                    }}
                  >
                    {6 + data.messages.length}
                  </Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Compartilhar mensagem"
                  onPress={() => {
                    Share.share({
                      message: `Titulo aleatorio\n${sample}`,
                    }).catch(() => setError("Não foi possível compartilhar."));
                  }}
                  style={{
                    borderRadius: 30,
                    paddingHorizontal: 11,
                    paddingVertical: 3,
                    backgroundColor: "#121738",
                  }}
                >
                  <Asset name="c56ef" width={13} height={14} />
                </Pressable>
              </View>
              {expanded && (
                <Text
                  style={{
                    fontFamily: "Poppins_400Regular",
                    fontSize: 12,
                    color: "#777",
                    marginTop: 16,
                  }}
                >
                  Comentários locais da prévia
                </Text>
              )}
            </View>
          )}
          {data.messages
            .filter(
              (m) =>
                !query || m.text.toLowerCase().includes(query.toLowerCase()),
            )
            .map((m) => (
              <View
                key={m.id}
                style={{
                  backgroundColor: "#121738",
                  alignSelf: "flex-end",
                  maxWidth: "88%",
                  borderRadius: 15,
                  padding: 12,
                  marginTop: 15,
                }}
              >
                <Text
                  style={{
                    fontFamily: "Poppins_400Regular",
                    color: "#fff",
                    fontSize: 14,
                  }}
                >
                  {m.text}
                </Text>
                <Text
                  style={{
                    fontFamily: "Inter_400Regular",
                    color: "#bbb",
                    fontSize: 10,
                    textAlign: "right",
                    marginTop: 5,
                  }}
                >
                  {m.time} · neste aparelho
                </Text>
              </View>
            ))}
          {!!query &&
            !data.messages.some((m) =>
              m.text.toLowerCase().includes(query.toLowerCase()),
            ) &&
            !sample.toLowerCase().includes(query.toLowerCase()) && (
              <Text
                style={{
                  fontFamily: "Poppins_400Regular",
                  textAlign: "center",
                  padding: 20,
                }}
              >
                Nenhuma conversa encontrada.
              </Text>
            )}
          {!!error && <Text style={{ color: "#b00" }}>{error}</Text>}
        </ScrollView>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 14,
            paddingHorizontal: 22,
            paddingTop: 10,
            paddingBottom: 9,
          }}
        >
          <TextInput
            accessibilityLabel="Escreva sua mensagem"
            value={draft}
            onChangeText={setDraft}
            placeholder="Escreva sua mensagem..."
            placeholderTextColor="#999"
            onSubmitEditing={send}
            returnKeyType="send"
            multiline={false}
            maxLength={2000}
            style={{
              backgroundColor: "#1a1a1a",
              color: "#fff",
              fontFamily: "AndadaPro_400Regular",
              fontSize: 16,
              paddingVertical: 11,
              paddingHorizontal: 23,
              borderRadius: 40,
              flex: 1,
              height: 45,
            }}
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Enviar mensagem"
            accessibilityState={{ disabled: !draft.trim() }}
            disabled={!draft.trim()}
            onPress={send}
            style={{
              width: 41,
              height: 41,
              borderRadius: 41,
              backgroundColor: "#121738",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text style={{ color: "#fff", fontSize: 31, lineHeight: 33 }}>
              ➤
            </Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}

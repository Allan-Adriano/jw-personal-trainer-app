import { useState } from "react";
import { Image } from "expo-image";
import { Linking, Modal, Pressable, Switch, Text, View } from "react-native";
import {
  Asset,
  Button,
  Field,
  Gradient,
  Screen,
  TitleBar,
  palette,
} from "./UI";
import { useAppState } from "./AppState";
import { Notice } from "../components/Notice";
export function EditProfileScreen({ onBack }: { onBack: () => void }) {
  const { data, role, update } = useAppState();
  const [form, setForm] = useState(data.profiles[role]);
  const [error, setError] = useState("");
  const change = (k: keyof typeof form, v: string) =>
    setForm((s) => ({ ...s, [k]: v }));
  function save() {
    if (!form.name.trim()) return setError("Informe seu nome.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      return setError("Informe um e-mail válido.");
    if (form.birth && !/^\d{2}\/\d{2}\/\d{4}$/.test(form.birth))
      return setError("Use dd/mm/aaaa na data de nascimento.");
    update((s) => ({
      ...s,
      profiles: { ...s.profiles, [role]: { ...form, name: form.name.trim() } },
    }));
    onBack();
  }
  return (
    <Screen dark>
      <TitleBar title="Minha Conta" onBack={onBack} dark />
      <View style={{ alignItems: "center", marginTop: 30, marginBottom: 40 }}>
        <Asset name="e73ef" />
      </View>
      <View style={{ paddingHorizontal: 15 }}>
        {[
          { key: "name", label: "Nome Completo" },
          { key: "email", label: "E-Mail" },
          { key: "phone", label: "Telefone" },
          { key: "birth", label: "Data de Nascimento" },
        ].map(({ key, label }) => (
          <View
            key={key}
            style={{
              padding: 17,
              paddingBottom: 0,
              borderRadius: 10,
              backgroundColor: "#101827",
              borderWidth: 1,
              borderColor: "#29313c",
              marginBottom: 22,
            }}
          >
            <Field
              label={label}
              dark
              value={form[key as keyof typeof form]}
              onChangeText={(v) => change(key as keyof typeof form, v)}
              keyboardType={
                key === "email"
                  ? "email-address"
                  : key === "phone"
                    ? "phone-pad"
                    : key === "birth"
                      ? "numbers-and-punctuation"
                      : "default"
              }
              placeholder={key === "birth" ? "dd/mm/aaaa" : undefined}
              autoCapitalize={key === "email" ? "none" : "words"}
            />
          </View>
        ))}
        {!!error && (
          <Text
            accessibilityRole="alert"
            style={{ color: "#ff7070", marginBottom: 18 }}
          >
            {error}
          </Text>
        )}
        <Button title="Salvar alterações" onPress={save} />
      </View>
    </Screen>
  );
}
export function ProgressScreen({ onBack }: { onBack: () => void }) {
  const [period, setPeriod] = useState("1M");
  const periods = ["7D", "1M", "3M", "6M", "1A"];
  const metrics =
    period === "7D"
      ? ["78.5 Kg", "24.2", "18%"]
      : period === "1M"
        ? ["78.5 Kg", "24.2", "18%"]
        : period === "3M"
          ? ["78.5 Kg", "24.2", "18%"]
          : ["78.5 Kg", "24.2", "18%"];
  return (
    <Screen dark>
      <TitleBar title="Histórico de evolução" onBack={onBack} dark />
      <View style={{ paddingHorizontal: 29, paddingTop: 24 }}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            gap: 12,
            marginBottom: 30,
          }}
        >
          {periods.map((p) => (
            <Pressable
              key={p}
              accessibilityRole="tab"
              accessibilityState={{ selected: period === p }}
              onPress={() => setPeriod(p)}
              style={{
                backgroundColor: period === p ? "#2563eb" : "#1e2736",
                flex: 1,
                height: 40,
                borderRadius: 10,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  fontFamily: "Inter_600SemiBold",
                  fontSize: 18,
                  color: "#fff",
                }}
              >
                {p}
              </Text>
            </Pressable>
          ))}
        </View>
        {[
          {
            label: "Peso Atual",
            value: metrics[0],
            delta: "- 2.3 Kg",
            icon: "b6369",
          },
          { label: "IMC", value: metrics[1], delta: "- 0.8", icon: "89386" },
          {
            label: "% Gordura",
            value: metrics[2],
            delta: "- 3%",
            icon: "89386",
          },
        ].map((m) => (
          <View
            key={m.label}
            style={{
              height: 120,
              borderRadius: 17,
              borderWidth: 1,
              borderColor: "#74767e",
              backgroundColor: "#1e2736",
              padding: 12,
              marginBottom: 25,
            }}
          >
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 9 }}
            >
              <View
                style={{
                  backgroundColor: "#152e58",
                  padding: 7,
                  borderRadius: 8,
                }}
              >
                <Asset name={m.icon} width={27} height={27} />
              </View>
              <Text
                style={{
                  fontFamily: "Inter_400Regular",
                  fontSize: 18,
                  color: "#ddd",
                  flex: 1,
                }}
              >
                {m.label}
              </Text>
              <Asset name="6f66a" width={27} height={27} />
            </View>
            <View
              style={{
                flexDirection: "row",
                alignItems: "flex-end",
                justifyContent: "space-between",
                paddingHorizontal: 12,
                marginTop: 16,
              }}
            >
              <Text
                style={{
                  fontFamily: "Inter_700Bold",
                  fontSize: 28,
                  color: "#fff",
                }}
              >
                {m.value}
              </Text>
              <Text
                style={{
                  fontFamily: "Inter_400Regular",
                  color: "#00dc60",
                  fontSize: 14,
                }}
              >
                {m.delta}
              </Text>
            </View>
          </View>
        ))}
        <View
          style={{
            backgroundColor: "#19212d",
            borderRadius: 17,
            borderWidth: 1,
            borderColor: "#74767e",
            padding: 16,
          }}
        >
          <Text
            style={{
              fontFamily: "Inter_600SemiBold",
              fontSize: 18,
              color: "#ddd",
              marginBottom: 8,
            }}
          >
            Evolução do Peso
          </Text>
          <Image
            source={require("../../assets/figma/cf138.png")}
            style={{ height: 213, width: "100%" }}
            contentFit="contain"
          />
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              color: "#bbc4d1",
              fontSize: 11,
              marginTop: 8,
            }}
          >
            Período selecionado: {period} · medições de demonstração
          </Text>
        </View>
        <Text
          style={{
            fontFamily: "Inter_600SemiBold",
            fontSize: 22,
            color: "#fff",
            marginTop: 30,
            marginBottom: 20,
          }}
        >
          Histórico de Medições
        </Text>
        {["25 Mar 2026", "18 Mar 2026", "11 Mar 2026", "04 Mar 2026"]
          .slice(0, period === "7D" ? 1 : period === "1M" ? 4 : 4)
          .map((date, i) => (
            <View
              key={date}
              style={{
                backgroundColor: "#1e2736",
                borderRadius: 14,
                padding: 16,
                marginBottom: 14,
              }}
            >
              <Text
                style={{
                  color: "#fff",
                  fontFamily: "Inter_600SemiBold",
                  marginBottom: 12,
                }}
              >
                {date}
              </Text>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                {[
                  ["Peso", `${(78.5 + i * 0.6).toFixed(1)} Kg`],
                  ["Gordura", `${18 + i}%`],
                  ["Músculo", `${42 - i * 0.2}%`],
                ].map(([l, v]) => (
                  <View key={l}>
                    <Text
                      style={{
                        color: "#aab2bf",
                        fontFamily: "Inter_400Regular",
                      }}
                    >
                      {l}
                    </Text>
                    <Text
                      style={{
                        color: "#fff",
                        fontFamily: "Inter_600SemiBold",
                        marginTop: 4,
                      }}
                    >
                      {v}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
      </View>
    </Screen>
  );
}
export function ChallengesScreen({ onBack }: { onBack: () => void }) {
  const { data, update } = useAppState();
  const [notice, setNotice] = useState<{
    title: string;
    message: string;
  } | null>(null);
  return (
    <Screen dark>
      <TitleBar title="Desafios e Conquistas" onBack={onBack} dark />
      <View style={{ padding: 24, paddingTop: 30 }}>
        <View style={{ flexDirection: "row", gap: 18 }}>
          {[
            {
              icon: "aa926",
              value: "12",
              label: "Conquista",
              bg: "#372000",
              border: "#875500",
            },
            {
              icon: "8af5d",
              value: String(8 + data.challenges.length),
              label: "Desafios",
              bg: "#0c1945",
              border: "#173ca5",
            },
            {
              icon: "983b9",
              value: "3.0K",
              label: "XP Total",
              bg: "#270b42",
              border: "#651394",
            },
          ].map((s) => (
            <View
              key={s.label}
              style={{
                flex: 1,
                backgroundColor: s.bg,
                borderWidth: 1,
                borderColor: s.border,
                borderRadius: 16,
                alignItems: "center",
                paddingVertical: 17,
              }}
            >
              <Asset name={s.icon} width={45} height={45} />
              <Text
                style={{
                  fontFamily: "Inter_600SemiBold",
                  fontSize: 25,
                  color: "#fff",
                  marginTop: 5,
                }}
              >
                {s.value}
              </Text>
              <Text
                style={{
                  fontFamily: "Inter_400Regular",
                  fontSize: 14,
                  color: "#fff",
                }}
              >
                {s.label}
              </Text>
            </View>
          ))}
        </View>
        <View
          style={{
            backgroundColor: "#241000",
            borderColor: "#865000",
            borderWidth: 1,
            borderRadius: 16,
            padding: 24,
            marginTop: 27,
          }}
        >
          <View style={{ flexDirection: "row", gap: 8, alignItems: "center" }}>
            <Asset name="aa926" width={22} height={24} />
            <Text
              style={{
                color: "#ffcf00",
                fontFamily: "Inter_400Regular",
                fontSize: 10,
              }}
            >
              DESAFIOS ATIVOS
            </Text>
          </View>
          <Text
            style={{
              fontFamily: "Inter_600SemiBold",
              color: "#fff",
              fontSize: 16,
              marginTop: 12,
            }}
          >
            Maratona de 30 Dias
          </Text>
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              color: "#ddd",
              fontSize: 14,
              marginTop: 7,
            }}
          >
            Complete 30 treinos consecutivos
          </Text>
          <ProgressValue count={18} total={30} color="#ff9700" />
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 9,
              marginTop: 14,
            }}
          >
            <Asset name="230e2" width={22} height={22} />
            <Text
              style={{
                fontFamily: "Inter_400Regular",
                color: "#ffcf00",
                fontSize: 10,
              }}
            >
              Medalha de Ouro + 500 XP
            </Text>
          </View>
        </View>
        <Text
          style={{
            fontFamily: "Inter_600SemiBold",
            fontSize: 20,
            color: "#fff",
            marginTop: 30,
            marginBottom: 30,
          }}
        >
          Desafios Disponíveis
        </Text>
        {[
          {
            id: "levantador",
            title: "Levantador Iniciante",
            desc: "Levante 100Kg no Supino",
            level: "Fácil",
            count: 75,
            total: 100,
            icon: "b86c4",
          },
          {
            id: "guerreiro",
            title: "Guerreio de Ferro",
            desc: "Complete 50 Treinos de Força",
            level: "Médio",
            count: 32,
            total: 50,
            icon: "8af5d",
          },
          {
            id: "consistencia",
            title: "Mestre da Consistência",
            desc: "Complete os treinos da semana",
            level: "Médio",
            count: 3,
            total: 6,
            icon: "75984",
          },
        ].map((c) => (
          <Pressable
            key={c.id}
            accessibilityRole="button"
            accessibilityLabel={`${data.challenges.includes(c.id) ? "Ver" : "Participar de"} ${c.title}`}
            onPress={() => {
              if (!data.challenges.includes(c.id))
                update((s) => ({ ...s, challenges: [...s.challenges, c.id] }));
              setNotice({
                title: c.title,
                message: data.challenges.includes(c.id)
                  ? "Você já está participando deste desafio na prévia."
                  : "Desafio adicionado ao seu perfil local.",
              });
            }}
            style={{
              backgroundColor: "#18212d",
              borderRadius: 17,
              borderWidth: 1,
              borderColor: "#74767e",
              padding: 12,
              marginBottom: 15,
            }}
          >
            <View
              style={{ flexDirection: "row", gap: 9, alignItems: "center" }}
            >
              <View
                style={{
                  backgroundColor: "#132c56",
                  padding: 7,
                  borderRadius: 8,
                }}
              >
                <Asset name={c.icon} width={25} height={26} />
              </View>
              <Text
                style={{
                  color: "#fff",
                  fontFamily: "Inter_700Bold",
                  fontSize: 18,
                  flex: 1,
                }}
              >
                {c.title}
              </Text>
              <Text
                style={{
                  color: c.level === "Fácil" ? "#00e987" : "#ffc400",
                  fontSize: 12,
                  backgroundColor: c.level === "Fácil" ? "#073d2b" : "#442d00",
                  paddingHorizontal: 12,
                  borderRadius: 20,
                }}
              >
                {c.level}
              </Text>
            </View>
            <Text
              style={{
                fontFamily: "Inter_400Regular",
                fontSize: 12,
                color: "#c9c9d3",
                marginTop: 7,
                marginLeft: 42,
              }}
            >
              {c.desc}
            </Text>
            <ProgressValue count={c.count} total={c.total} color="#0059b9" />
          </Pressable>
        ))}
        <Text
          style={{
            color: "#fff",
            fontFamily: "Inter_600SemiBold",
            fontSize: 20,
            marginVertical: 22,
          }}
        >
          Conquistas
        </Text>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
          {[
            "Primeira Conquista",
            "Semana Perfeita",
            "Lenda da Academia",
            "Transformação Total",
          ].map((t, i) => (
            <View
              key={t}
              style={{
                backgroundColor: "#1e2736",
                borderRadius: 14,
                padding: 16,
                width: "48%",
                alignItems: "center",
              }}
            >
              <Asset name={i < 2 ? "aad56" : "d84e7"} width={36} height={36} />
              <Text
                style={{
                  color: "#fff",
                  fontFamily: "Inter_600SemiBold",
                  textAlign: "center",
                  marginTop: 12,
                }}
              >
                {t}
              </Text>
              <Text style={{ color: "#aaa", fontSize: 12, marginTop: 8 }}>
                {i < 2 ? ["15 Nov 2025", "20 Nov 2025"][i] : "Bloqueado"}
              </Text>
            </View>
          ))}
        </View>
      </View>
      {notice && <Notice {...notice} onClose={() => setNotice(null)} />}
    </Screen>
  );
}
function ProgressValue({
  count,
  total,
  color,
}: {
  count: number;
  total: number;
  color: string;
}) {
  return (
    <View style={{ marginTop: 24 }}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginBottom: 5,
        }}
      >
        <Text
          style={{
            fontFamily: "Inter_400Regular",
            fontSize: 12,
            color: "#ccc",
          }}
        >
          Progresso
        </Text>
        <Text
          style={{ fontFamily: "Inter_700Bold", fontSize: 12, color: "#fff" }}
        >
          {count}/{total}
        </Text>
      </View>
      <View
        style={{
          height: 12,
          borderRadius: 20,
          backgroundColor: "#1d2938",
          overflow: "hidden",
        }}
      >
        <View
          style={{
            height: 12,
            width: `${(count / total) * 100}%`,
            backgroundColor: color,
            borderRadius: 20,
          }}
        />
      </View>
    </View>
  );
}
export function SettingsScreen({ onBack }: { onBack: () => void }) {
  const { data, update, reset } = useAppState();
  const [confirm, setConfirm] = useState(false);
  const groups = [
    {
      title: "Notificações",
      icon: "3d19a",
      rows: [
        ["push", "Notificação Push", "Receba alertas de treinos e conquista"],
        ["email", "Notificação por E-mail", "Receba atualizações por e-mail"],
      ],
    },
    {
      title: "Segurança e Privacidade",
      icon: "a6606",
      rows: [
        [
          "biometrics",
          "Autenticação Biométrica",
          "Use impressão digital ou Face ID",
        ],
        ["privacy", "Notificação por E-mail", "Receba atualizações por e-mail"],
      ],
    },
    {
      title: "Dados e Armazenamento",
      icon: "48355",
      rows: [
        ["backup", "Backup Automático", "Salva seus dados na nuvem"],
        ["offline", "Modo Offline", "Acessa treinos sem internet"],
      ],
    },
    {
      title: "Preferências",
      icon: "9b4d0",
      rows: [["dark", "Modo Escuro", "Aparência das telas de acompanhamento"]],
    },
  ];
  return (
    <Screen dark>
      <TitleBar title="Configuração Avançada" onBack={onBack} dark />
      <View style={{ padding: 21, paddingTop: 23 }}>
        {groups.map((g) => (
          <View key={g.title}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 8,
                marginBottom: 20,
              }}
            >
              <Asset name={g.icon} width={30} height={30} />
              <Text
                style={{
                  fontFamily: "Inter_700Bold",
                  fontSize: 24,
                  color: "#fff",
                  flex: 1,
                }}
              >
                {g.title}
              </Text>
            </View>
            {g.rows.map(([key, title, subtitle]) => (
              <View
                key={key}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  padding: 16,
                  backgroundColor: "#1e2736",
                  borderRadius: 17,
                  borderWidth: 1,
                  borderColor: "#74767e",
                  marginBottom: 20,
                  minHeight: 88,
                }}
              >
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      fontFamily: "Inter_600SemiBold",
                      fontSize: 20,
                      color: "#fff",
                    }}
                  >
                    {title}
                  </Text>
                  <Text
                    style={{
                      fontFamily: "Inter_400Regular",
                      fontSize: 16,
                      color: "#fff",
                      marginTop: 5,
                    }}
                  >
                    {subtitle}
                  </Text>
                </View>
                <Switch
                  accessibilityLabel={title}
                  value={!!data.preferences[key]}
                  onValueChange={(value) =>
                    update((s) => ({
                      ...s,
                      preferences: { ...s.preferences, [key]: value },
                    }))
                  }
                  thumbColor="#fff"
                  trackColor={{ false: "#354052", true: "#2563eb" }}
                />
              </View>
            ))}
          </View>
        ))}
        <Text
          style={{
            fontFamily: "Inter_400Regular",
            fontSize: 12,
            color: "#abb7c8",
            marginVertical: 12,
          }}
        >
          As opções nesta prévia guardam preferências locais. Envio de
          notificações, biometria e backup na nuvem dependem da integração dos
          serviços.
        </Text>
        <Text
          style={{
            fontFamily: "Inter_700Bold",
            fontSize: 22,
            color: "#fff",
            marginVertical: 20,
          }}
        >
          Ações Críticas
        </Text>
        <Button
          title="Limpar dados da prévia"
          onPress={() => setConfirm(true)}
          style={{ backgroundColor: "#7f1d1d" }}
        />
      </View>
      <Modal
        visible={confirm}
        transparent
        onRequestClose={() => setConfirm(false)}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: "#000b",
            justifyContent: "center",
            padding: 24,
          }}
        >
          <View
            style={{ backgroundColor: "#fff", padding: 24, borderRadius: 18 }}
          >
            <Text style={{ fontFamily: "Montserrat_700Bold", fontSize: 20 }}>
              Limpar dados locais?
            </Text>
            <Text
              style={{ fontFamily: "Poppins_400Regular", marginVertical: 18 }}
            >
              O perfil, os favoritos, as mensagens e os treinos criados nesta
              prévia serão restaurados aos exemplos iniciais.
            </Text>
            <Button
              title="Cancelar"
              light
              onPress={() => setConfirm(false)}
              style={{ marginBottom: 12 }}
            />
            <Button
              title="Restaurar exemplos"
              onPress={() => {
                reset();
                setConfirm(false);
              }}
            />
          </View>
        </View>
      </Modal>
    </Screen>
  );
}
export function HelpScreen({ onBack }: { onBack: () => void }) {
  const [open, setOpen] = useState<number | null>(null);
  const [notice, setNotice] = useState<{
    title: string;
    message: string;
  } | null>(null);
  const faqs = [
    [
      "Como alterar minha senha?",
      "Abra a tela de Login e toque em “Esqueceu a senha ?”. Nesta prévia é possível validar o formulário; a alteração no servidor depende da integração de autenticação.",
    ],
    [
      "Como cancelar minha assinatura?",
      "O front permite visualizar os planos, mas não realiza cobranças. Para uma assinatura real, entre em contato com a academia.",
    ],
    [
      "Como salvar um treino?",
      "Abra um exercício e toque no ícone de marcador no topo. Ele aparecerá em Conta > Salvos. Toque novamente para remover.",
    ],
  ];
  const contact = (kind: "phone" | "email") =>
    setNotice({
      title:
        kind === "phone"
          ? "Telefone de demonstração"
          : "E-mail de demonstração",
      message:
        "Os contatos exibidos fazem parte do protótipo do Figma. Confirme os contatos reais da academia antes de usá-los.",
    });
  return (
    <Screen dark>
      <TitleBar title="Ajuda e suporte" onBack={onBack} dark />
      <View style={{ padding: 19, paddingTop: 42 }}>
        <Text
          style={{
            fontFamily: "Montserrat_700Bold",
            fontSize: 20,
            color: "#fff",
            marginBottom: 27,
          }}
        >
          Entre em Contato
        </Text>
        {[
          {
            title: "Telefone",
            desc: "+55 (83) 9999-9999",
            action: "Ligar Agora",
            icon: "49bf4",
            type: "phone",
          },
          {
            title: "Email",
            desc: "suporte@jwacademia.com",
            action: "Enviar Email",
            icon: "15ce2",
            type: "email",
          },
        ].map((c) => (
          <Pressable
            key={c.title}
            accessibilityRole="button"
            accessibilityLabel={c.action}
            onPress={() => contact(c.type as "phone" | "email")}
            style={{ marginHorizontal: 29, marginBottom: 20 }}
          >
            <Gradient
              style={{
                padding: 20,
                minHeight: 84,
                flexDirection: "row",
                gap: 25,
                alignItems: "center",
                borderWidth: 1,
                borderColor: "#71717a",
              }}
            >
              <Asset name={c.icon} />
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontFamily: "Montserrat_700Bold",
                    color: "#fff",
                    fontSize: 16,
                  }}
                >
                  {c.title}
                </Text>
                <Text
                  style={{
                    fontFamily: "Montserrat_400Regular",
                    fontSize: 14,
                    color: "#9390a3",
                    marginTop: 8,
                  }}
                >
                  {c.desc}
                </Text>
              </View>
              <Text
                style={{
                  fontFamily: "Montserrat_700Bold",
                  color: "#5a8cff",
                  fontSize: 13,
                  width: 70,
                  textAlign: "center",
                }}
              >
                {c.action}
              </Text>
            </Gradient>
          </Pressable>
        ))}
        <Text
          style={{
            fontFamily: "Montserrat_700Bold",
            fontSize: 20,
            color: "#fff",
            marginTop: 10,
            marginBottom: 26,
          }}
        >
          Perguntas Frequentes
        </Text>
        {faqs.map(([q, a], i) => (
          <View key={q} style={{ marginBottom: 20 }}>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ expanded: open === i }}
              onPress={() => setOpen(open === i ? null : i)}
            >
              <Gradient
                style={{
                  paddingVertical: 14,
                  paddingHorizontal: 19,
                  borderWidth: 1,
                  borderColor: "#71717a",
                  flexDirection: "row",
                  alignItems: "center",
                }}
              >
                <Text
                  style={{
                    fontFamily: "Montserrat_500Medium",
                    fontSize: 20,
                    color: "#fff",
                    flex: 1,
                  }}
                >
                  {q}
                </Text>
                <Text style={{ color: "#fff", fontSize: 24 }}>
                  {open === i ? "⌃" : "⌄"}
                </Text>
              </Gradient>
            </Pressable>
            {open === i && (
              <Text
                style={{
                  fontFamily: "Poppins_400Regular",
                  fontSize: 14,
                  color: "#ddd",
                  padding: 15,
                  lineHeight: 21,
                }}
              >
                {a}
              </Text>
            )}
          </View>
        ))}
        <Text
          style={{
            fontFamily: "Montserrat_700Bold",
            fontSize: 20,
            color: "#fff",
            marginTop: 10,
            marginBottom: 28,
          }}
        >
          Recursos Úteis
        </Text>
        <View style={{ flexDirection: "row", gap: 12 }}>
          {["Central de ajuda", "Sobre nós"].map((t) => (
            <Pressable
              key={t}
              accessibilityRole="button"
              onPress={() =>
                setNotice({
                  title: t,
                  message:
                    t === "Sobre nós"
                      ? "JW Personal Trainer — prévia do aplicativo de acompanhamento de treinos para alunos e instrutores."
                      : "Use a busca para encontrar exercícios, salve seus favoritos na Conta e acompanhe os treinos na aba Treinos.",
                })
              }
              style={{ flex: 1 }}
            >
              <Gradient
                style={{ padding: 24, alignItems: "center", minHeight: 150 }}
              >
                <Asset name="ff4cd" />
                <Text
                  style={{
                    fontFamily: "Montserrat_700Bold",
                    fontSize: 18,
                    color: "#fff",
                    marginTop: 12,
                    textAlign: "center",
                  }}
                >
                  {t}
                </Text>
              </Gradient>
            </Pressable>
          ))}
        </View>
        <Button
          style={{ marginTop: 24 }}
          title="Enviar Feedback"
          onPress={() =>
            setNotice({
              title: "Feedback",
              message:
                "Esta versão está pronta para revisão do front. Anote a tela e o comportamento que deseja ajustar para enviar junto ao seu teste.",
            })
          }
        />
        <Pressable
          accessibilityRole="button"
          onPress={() =>
            setNotice({
              title: "Termos de uso",
              message:
                "Versão de demonstração. Os dados ficam apenas no aparelho. Nenhuma assinatura, cobrança ou comunicação externa é realizada pelo app.",
            })
          }
        >
          <Text
            style={{
              fontFamily: "Poppins_400Regular",
              color: "#7aa2ff",
              textAlign: "center",
              padding: 20,
            }}
          >
            Termos de uso
          </Text>
        </Pressable>
      </View>
      {notice && <Notice {...notice} onClose={() => setNotice(null)} />}
    </Screen>
  );
}

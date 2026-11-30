import { useState } from "react";
import { Modal, Pressable, ScrollView, Text, View } from "react-native";
export function SelectField({
  label,
  value,
  options,
  onChange,
  placeholder = "Selecione",
}: {
  label: string;
  value: string;
  options: {
    label: string;
    value: string;
  }[];
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ expanded: open }}
        onPress={() => setOpen(true)}
        style={{
          borderRadius: 12,
          borderWidth: 1,
          borderColor: "#b4b4b4",
          backgroundColor: "#d9d9d9",
          paddingHorizontal: 13,
          paddingVertical: 10,
          minHeight: 40,
          flexDirection: "row",
          gap: 8,
          alignItems: "center",
        }}
      >
        <Text
          style={{
            fontFamily: "Poppins_400Regular",
            fontSize: 14,
            color: value ? "#111" : "#777",
            flex: 1,
          }}
        >
          {options.find((o) => o.value === value)?.label ?? placeholder}
        </Text>
        <Text style={{ fontSize: 20, color: "#888" }}>⌄</Text>
      </Pressable>
      <Modal
        transparent
        visible={open}
        onRequestClose={() => setOpen(false)}
        animationType="fade"
      >
        <View
          style={{
            flex: 1,
            backgroundColor: "#0008",
            padding: 24,
            justifyContent: "center",
          }}
        >
          <View
            style={{
              backgroundColor: "#fff",
              borderRadius: 16,
              padding: 20,
              maxHeight: "75%",
            }}
          >
            <Text
              style={{
                fontFamily: "Montserrat_700Bold",
                fontSize: 20,
                marginBottom: 16,
              }}
            >
              {label}
            </Text>
            <ScrollView keyboardShouldPersistTaps="handled">
              {options.map((o) => (
                <Pressable
                  key={o.value}
                  accessibilityRole="button"
                  accessibilityState={{ selected: value === o.value }}
                  onPress={() => {
                    onChange(o.value);
                    setOpen(false);
                  }}
                  style={{
                    padding: 13,
                    backgroundColor:
                      value === o.value ? "#121738" : "transparent",
                    borderRadius: 10,
                  }}
                >
                  <Text
                    style={{
                      fontFamily: "Poppins_400Regular",
                      color: value === o.value ? "#fff" : "#000",
                    }}
                  >
                    {o.label}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
            <Pressable
              accessibilityRole="button"
              onPress={() => setOpen(false)}
              style={{ padding: 15, alignItems: "center" }}
            >
              <Text style={{ fontFamily: "Poppins_400Regular" }}>Cancelar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </>
  );
}

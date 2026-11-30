import React from "react";
import { Image, ImageStyle } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { designAssets } from "./assets";
import { fonts } from "../theme";
export const palette = {
  dark: "#0b0f14",
  card: "#1e2736",
  input: "#354052",
  muted: "#c2c4ca",
  blue: "#2563eb",
  purple: "#581c87",
  nav: "#191919",
  selected: "#121738",
};
export function Asset({
  name,
  width,
  height,
  tintColor,
  style,
}: {
  name: string;
  width?: number;
  height?: number;
  tintColor?: string;
  style?: ImageStyle;
}) {
  const a = designAssets[name];
  if (!a) return null;
  return (
    <Image
      source={a.source}
      contentFit="contain"
      tintColor={tintColor}
      style={[{ width: width ?? a.width, height: height ?? a.height }, style]}
    />
  );
}
export function Action({
  label,
  onPress,
  children,
  style,
  disabled = false,
}: {
  label: string;
  onPress: () => void;
  children: React.ReactNode;
  style?: ViewStyle;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      hitSlop={6}
      style={({ pressed }) => [
        {
          minHeight: 40,
          minWidth: 40,
          alignItems: "center",
          justifyContent: "center",
          opacity: disabled ? 0.45 : pressed ? 0.65 : 1,
        },
        style,
      ]}
    >
      {children}
    </Pressable>
  );
}
export function Back({
  onPress,
  dark = false,
}: {
  onPress: () => void;
  dark?: boolean;
}) {
  return (
    <Action label="Voltar" onPress={onPress}>
      <Image
        source={require("../../assets/back.png")}
        tintColor={dark ? "#fff" : "#000"}
        style={{ width: 29, height: 29, transform: [{ scaleX: -1 }] }}
        contentFit="contain"
      />
    </Action>
  );
}
export function Logo({
  white = false,
  width = 64,
}: {
  white?: boolean;
  width?: number;
}) {
  return (
    <View style={{ width, height: width * 0.5, overflow: "hidden" }}>
      <Image
        source={
          white
            ? require("../../assets/figma/3df30.png")
            : require("../../assets/figma/07856.png")
        }
        style={{
          width,
          height: width,
          position: "absolute",
          top: -width * 0.25,
        }}
        contentFit="contain"
      />
    </View>
  );
}
export function Screen({
  children,
  dark = false,
  wallpaper = false,
  wallpaperOffset = 0,
  scroll = true,
  style,
}: {
  children: React.ReactNode;
  dark?: boolean;
  wallpaper?: boolean;
  wallpaperOffset?: number;
  scroll?: boolean;
  style?: ViewStyle;
}) {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const top = Math.max(insets.top, (60 * Math.min(width, 430)) / 430);
  return (
    <View
      style={[
        {
          flex: 1,
          backgroundColor: wallpaper ? "#2d2d2d" : dark ? palette.dark : "#fff",
        },
        style,
      ]}
    >
      {wallpaper && (
        <Image
          source={require("../../assets/figma/66978.png")}
          contentFit="cover"
          style={[
            StyleSheet.absoluteFill,
            { opacity: 0.25, bottom: -wallpaperOffset },
          ]}
        />
      )}
      <View style={{ height: top }} />
      {scroll ? (
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingBottom: 20 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        children
      )}
    </View>
  );
}
export function TitleBar({
  title,
  onBack,
  dark = false,
}: {
  title: string;
  onBack?: () => void;
  dark?: boolean;
}) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        marginHorizontal: 15,
        paddingBottom: 16,
        borderBottomWidth: dark ? 1 : 0,
        borderColor: "#41484e",
        minHeight: 66,
      }}
    >
      {onBack && <Back onPress={onBack} dark={dark} />}
      <Text
        accessibilityRole="header"
        style={{
          fontFamily: dark ? "Inter_600SemiBold" : "Montserrat_700Bold",
          fontSize: dark ? 28 : 32,
          color: dark ? "#fff" : "#000",
          flex: 1,
        }}
      >
        {title}
      </Text>
      {!dark && <Logo />}
    </View>
  );
}
export function Gradient({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: ViewStyle;
}) {
  return (
    <LinearGradient
      colors={["#121738", "#581c87"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[{ borderRadius: 10 }, style]}
    >
      {children}
    </LinearGradient>
  );
}
export function Button({
  title,
  onPress,
  disabled = false,
  light = false,
  style,
}: {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  light?: boolean;
  style?: ViewStyle;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      accessibilityState={{ disabled }}
      onPress={onPress}
      style={({ pressed }) => [
        {
          backgroundColor: light ? "#d9d9d9" : "#21257d",
          padding: 13,
          borderRadius: 12,
          alignItems: "center",
          justifyContent: "center",
          minHeight: 48,
          opacity: disabled ? 0.45 : pressed ? 0.7 : 1,
        },
        style,
      ]}
    >
      <Text
        style={{
          fontFamily: fonts.body,
          fontSize: 18,
          color: light ? "#000" : "#fff",
        }}
      >
        {title}
      </Text>
    </Pressable>
  );
}
export function Field({
  label,
  dark = false,
  error,
  ...props
}: TextInputProps & {
  label: string;
  dark?: boolean;
  error?: string;
}) {
  return (
    <View style={{ marginBottom: 20 }}>
      <Text
        style={{
          fontFamily: fonts.body,
          fontSize: 16,
          color: dark ? "#fff" : "#000",
          marginBottom: 9,
        }}
      >
        {label}
      </Text>
      <TextInput
        {...props}
        accessibilityLabel={props.accessibilityLabel ?? label}
        placeholderTextColor={dark ? "#d1d4dc" : "#999"}
        style={[
          {
            backgroundColor: dark ? palette.input : "#d9d9d9",
            borderRadius: 12,
            borderWidth: 1,
            borderColor: error ? "#ef4444" : dark ? "#4b5563" : "#b7b7b7",
            paddingHorizontal: 14,
            paddingVertical: 12,
            color: dark ? "#fff" : "#000",
            fontFamily: fonts.body,
            fontSize: 15,
            minHeight: 46,
          },
          props.style,
        ]}
      />
      {!!error && (
        <Text
          accessibilityRole="alert"
          style={{ color: "#ff5050", fontFamily: fonts.body, marginTop: 6 }}
        >
          {error}
        </Text>
      )}
    </View>
  );
}
export function Empty({
  text,
  dark = false,
}: {
  text: string;
  dark?: boolean;
}) {
  return (
    <Text
      style={{
        padding: 28,
        textAlign: "center",
        fontFamily: fonts.body,
        color: dark ? "#fff" : "#555",
      }}
    >
      {text}
    </Text>
  );
}
export const textStyles = StyleSheet.create({
  heading: { fontFamily: "Montserrat_700Bold", fontSize: 20, color: "#fff" },
  body: { fontFamily: fonts.body, fontSize: 15, color: "#fff" },
  small: { fontFamily: fonts.body, fontSize: 12, color: "#c7c7c7" },
});

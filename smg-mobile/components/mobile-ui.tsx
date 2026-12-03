import { Ionicons } from "@expo/vector-icons";
import { Alert, Image, Linking, Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import type { ComponentProps, ReactNode } from "react";
import { ScreenContainer } from "@/components/screen-container";

export const COLORS = {
  navy: "#061A45",
  navyDeep: "#030D24",
  blue: "#1C6BFF",
  blueDark: "#0D3B96",
  blueSoft: "#E6EFFF",
  page: "#F5F9FF",
  ink: "#0B1630",
  muted: "#5B6785",
  line: "#E2E9F7",
  white: "#FFFFFF",
  green: "#25D366",
  amber: "#FFB020",
} as const;

export type IconName = ComponentProps<typeof Ionicons>["name"];

export async function openExternal(url: string) {
  try {
    await Linking.openURL(url);
  } catch {
    const message = "Impossible d’ouvrir ce lien sur cet appareil.";
    if (Platform.OS === "web" && typeof window !== "undefined") {
      window.alert(message);
    } else {
      Alert.alert("Lien indisponible", message);
    }
  }
}

export function AppHeader({ label = "Pointe-Noire · Congo" }: { label?: string }) {
  return (
    <View style={styles.header}>
      <View style={styles.logoFrame}>
        <Image source={require("@/assets/images/logo-s.png")} style={styles.logo} resizeMode="contain" />
      </View>
      <View style={styles.brandCopy}>
        <Text style={styles.brandName}>STORY MAKERS</Text>
        <Text style={styles.brandSub}>GROUP · {label.toUpperCase()}</Text>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Contacter Story Makers Group sur WhatsApp"
        onPress={() => openExternal("https://wa.me/242065147090?text=Bonjour%20STORY%20MAKERS%20GROUP%2C%20je%20souhaite%20avoir%20des%20informations.")}
        style={({ pressed }) => [styles.headerAction, pressed && styles.pressed]}
      >
        <Ionicons name="logo-whatsapp" size={22} color={COLORS.green} />
      </Pressable>
    </View>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  actionLabel,
  onAction,
}: {
  eyebrow?: string;
  title: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <View style={styles.sectionHeading}>
      <View style={{ flex: 1 }}>
        {eyebrow ? <Text style={styles.eyebrow}>{eyebrow.toUpperCase()}</Text> : null}
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      {actionLabel && onAction ? (
        <Pressable accessibilityRole="button" onPress={onAction} hitSlop={8}>
          <Text style={styles.sectionAction}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export function ActionButton({
  label,
  icon,
  onPress,
  variant = "primary",
}: {
  label: string;
  icon?: IconName;
  onPress: () => void;
  variant?: "primary" | "light" | "whatsapp" | "outline";
}) {
  const buttonStyle = variant === "light"
    ? styles.buttonLight
    : variant === "whatsapp"
      ? styles.buttonWhatsApp
      : variant === "outline"
        ? styles.buttonOutline
        : styles.buttonPrimary;
  const textStyle = variant === "light" ? styles.buttonTextDark : variant === "outline" ? styles.buttonTextBlue : styles.buttonTextLight;
  const iconColor = variant === "light" ? COLORS.navy : variant === "outline" ? COLORS.blue : COLORS.white;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, buttonStyle, pressed && styles.pressed]}
    >
      {icon ? <Ionicons name={icon} size={18} color={iconColor} /> : null}
      <Text style={[styles.buttonText, textStyle]}>{label}</Text>
    </Pressable>
  );
}

export function IconBubble({ name, color = COLORS.blue, background = COLORS.blueSoft, size = 42 }: { name: IconName; color?: string; background?: string; size?: number }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: background, alignItems: "center", justifyContent: "center" }}>
      <Ionicons name={name} size={Math.round(size * 0.48)} color={color} />
    </View>
  );
}

export function Page({ children, contentStyle }: { children: ReactNode; contentStyle?: object }) {
  return (
    <ScreenContainer containerClassName="bg-[#F5F9FF]" safeAreaClassName="bg-[#F5F9FF]">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.pageContent, contentStyle]}>
        {children}
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  pageContent: { width: "100%", maxWidth: 560, alignSelf: "center", paddingHorizontal: 20, paddingTop: 10, paddingBottom: 34, gap: 22 },
  header: { minHeight: 58, flexDirection: "row", alignItems: "center", gap: 11 },
  logoFrame: { width: 50, height: 46, borderRadius: 12, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.line, alignItems: "center", justifyContent: "center", overflow: "hidden" },
  logo: { width: 46, height: 39 },
  brandCopy: { flex: 1 },
  brandName: { color: COLORS.navy, fontSize: 13, fontWeight: "900", letterSpacing: 0.7 },
  brandSub: { color: COLORS.muted, fontSize: 9, fontWeight: "700", letterSpacing: 0.65, marginTop: 2 },
  headerAction: { width: 42, height: 42, borderRadius: 21, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.line, alignItems: "center", justifyContent: "center" },
  sectionHeading: { flexDirection: "row", alignItems: "flex-end", gap: 12, marginBottom: 13 },
  eyebrow: { color: COLORS.blue, fontSize: 10, fontWeight: "800", letterSpacing: 1.2, marginBottom: 4 },
  sectionTitle: { color: COLORS.ink, fontSize: 19, lineHeight: 25, fontWeight: "800", letterSpacing: -0.3 },
  sectionAction: { color: COLORS.blue, fontSize: 12, fontWeight: "800", paddingBottom: 3 },
  button: { minHeight: 48, paddingHorizontal: 16, borderRadius: 14, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 9 },
  buttonPrimary: { backgroundColor: COLORS.blue },
  buttonLight: { backgroundColor: COLORS.white },
  buttonWhatsApp: { backgroundColor: "#178F4B" },
  buttonOutline: { borderWidth: 1, borderColor: "#B8CEF8", backgroundColor: COLORS.white },
  buttonText: { fontSize: 13, fontWeight: "800" },
  buttonTextLight: { color: COLORS.white },
  buttonTextDark: { color: COLORS.navy },
  buttonTextBlue: { color: COLORS.blue },
  pressed: { opacity: 0.76, transform: [{ scale: 0.99 }] },
});

import { Ionicons } from "@expo/vector-icons";
import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { AppHeader, COLORS, IconBubble, openExternal, Page, SectionHeading } from "@/components/mobile-ui";
import { SERVICES, siteLink } from "@/constants/content";

export default function ServicesScreen() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("fr");
    if (!normalized) return SERVICES;
    return SERVICES.filter((item) => `${item.title} ${item.description}`.toLocaleLowerCase("fr").includes(normalized));
  }, [query]);

  return (
    <Page>
      <AppHeader />
      <View style={styles.intro}><Text style={styles.eyebrow}>STORY MAKERS GROUP</Text><Text style={styles.title}>Un groupe, plusieurs univers.</Text><Text style={styles.body}>Choisissez le service qui répond à votre besoin. Chaque rubrique ouvre sa page officielle.</Text></View>
      <View style={styles.searchBox}><Ionicons name="search-outline" size={19} color={COLORS.muted} /><TextInput value={query} onChangeText={setQuery} placeholder="Rechercher un service" placeholderTextColor="#8B96AA" style={styles.searchInput} returnKeyType="search" accessibilityLabel="Rechercher un service" /><Pressable accessibilityRole="button" accessibilityLabel="Effacer la recherche" onPress={() => setQuery("")} hitSlop={8}><Ionicons name="close-circle" size={18} color={query ? COLORS.muted : "transparent"} /></Pressable></View>
      <SectionHeading eyebrow={`${filtered.length} univers`} title="Explorez les services" />
      <View style={styles.list}>
        {filtered.map((item) => (
          <Pressable key={item.title} onPress={() => openExternal(siteLink(item.path))} style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
            <IconBubble name={item.icon} background={item.accent} size={46} />
            <View style={styles.copy}><Text style={styles.name}>{item.title}</Text><Text style={styles.description}>{item.description}</Text></View>
            <Ionicons name="open-outline" size={18} color={COLORS.blue} />
          </Pressable>
        ))}
        {filtered.length === 0 ? <View style={styles.empty}><Ionicons name="search" size={24} color={COLORS.muted} /><Text style={styles.emptyText}>Aucun service ne correspond à « {query} ».</Text></View> : null}
      </View>
    </Page>
  );
}

const styles = StyleSheet.create({
  intro: { gap: 7, paddingTop: 2 },
  eyebrow: { color: COLORS.blue, fontSize: 10, letterSpacing: 1.2, fontWeight: "900" },
  title: { color: COLORS.ink, fontSize: 27, lineHeight: 33, fontWeight: "900", letterSpacing: -0.7 },
  body: { color: COLORS.muted, fontSize: 13, lineHeight: 20, maxWidth: 430 },
  searchBox: { minHeight: 50, borderRadius: 15, borderWidth: 1, borderColor: COLORS.line, backgroundColor: COLORS.white, paddingHorizontal: 14, flexDirection: "row", alignItems: "center", gap: 10 },
  searchInput: { flex: 1, color: COLORS.ink, fontSize: 13, paddingVertical: 10 },
  list: { gap: 9, marginTop: -8 },
  row: { minHeight: 76, backgroundColor: COLORS.white, borderRadius: 17, borderWidth: 1, borderColor: COLORS.line, flexDirection: "row", alignItems: "center", paddingHorizontal: 12, gap: 12 },
  copy: { flex: 1, gap: 4 },
  name: { color: COLORS.ink, fontSize: 13, fontWeight: "800" },
  description: { color: COLORS.muted, fontSize: 10, lineHeight: 15 },
  empty: { alignItems: "center", padding: 28, gap: 10 },
  emptyText: { color: COLORS.muted, textAlign: "center", fontSize: 12 },
  pressed: { opacity: 0.72 },
});

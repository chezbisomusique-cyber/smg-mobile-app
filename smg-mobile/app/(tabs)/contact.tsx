import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { ActionButton, AppHeader, COLORS, IconBubble, openExternal, Page, SectionHeading } from "@/components/mobile-ui";
import { CONTACT, siteLink } from "@/constants/content";

const CONTACT_ROWS = [
  { title: "Appeler l’équipe", detail: CONTACT.phoneLabel, icon: "call-outline" as const, color: "#E7F8EE", link: CONTACT.phoneLink },
  { title: "Écrire par e-mail", detail: CONTACT.email, icon: "mail-outline" as const, color: "#E6EFFF", link: CONTACT.emailLink },
  { title: "Nous trouver", detail: "Pointe-Noire, Congo", icon: "location-outline" as const, color: "#FFF4D6", link: CONTACT.maps },
];

export default function ContactScreen() {
  return (
    <Page>
      <AppHeader />
      <View style={styles.intro}><Text style={styles.eyebrow}>ON EN PARLE ?</Text><Text style={styles.title}>Parlons de votre projet.</Text><Text style={styles.body}>Un devis, une réservation ou une question sur nos services ? Choisissez le moyen de contact qui vous convient.</Text></View>
      <View style={styles.whatsappCard}>
        <View style={styles.whatsappTop}><View style={styles.onlineDot} /><Text style={styles.onlineLabel}>CONTACT DIRECT</Text></View>
        <Text style={styles.whatsappTitle}>Un premier échange, simplement.</Text>
        <Text style={styles.whatsappBody}>Écrivez à l’équipe sur WhatsApp pour être orienté vers le bon service.</Text>
        <ActionButton label="Continuer sur WhatsApp" icon="logo-whatsapp" variant="whatsapp" onPress={() => openExternal(CONTACT.whatsapp)} />
      </View>
      <View>
        <SectionHeading eyebrow="À votre écoute" title="Autres coordonnées" />
        <View style={styles.rows}>
          {CONTACT_ROWS.map((row) => (
            <Pressable key={row.title} onPress={() => openExternal(row.link)} style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
              <IconBubble name={row.icon} background={row.color} size={44} />
              <View style={styles.rowCopy}><Text style={styles.rowTitle}>{row.title}</Text><Text style={styles.rowDetail}>{row.detail}</Text></View>
              <Ionicons name="open-outline" size={18} color={COLORS.blue} />
            </Pressable>
          ))}
        </View>
      </View>
      <View style={styles.quoteCard}>
        <View style={styles.quoteIcon}><Ionicons name="document-text-outline" size={22} color={COLORS.blue} /></View>
        <Text style={styles.quoteTitle}>Vous avez déjà une idée en tête ?</Text>
        <Text style={styles.quoteBody}>Décrivez votre besoin sur le formulaire officiel. L’équipe indique un délai de réponse initiale sous 24 h ouvrées.</Text>
        <ActionButton label="Demander un devis gratuit" icon="open-outline" variant="primary" onPress={() => openExternal(siteLink("contact.html"))} />
      </View>
      <Text style={styles.disclaimer}>Les demandes, réservations et devis sont traités par Story Makers Group via les canaux officiels.</Text>
    </Page>
  );
}

const styles = StyleSheet.create({
  intro: { gap: 7, paddingTop: 2 },
  eyebrow: { color: COLORS.blue, fontSize: 10, letterSpacing: 1.2, fontWeight: "900" },
  title: { color: COLORS.ink, fontSize: 28, lineHeight: 34, fontWeight: "900", letterSpacing: -0.7 },
  body: { color: COLORS.muted, fontSize: 13, lineHeight: 20 },
  whatsappCard: { backgroundColor: COLORS.navy, borderRadius: 22, padding: 19, gap: 12 },
  whatsappTop: { flexDirection: "row", alignItems: "center", gap: 7 },
  onlineDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: "#6DE5A0" },
  onlineLabel: { color: "#B8CEF8", fontSize: 9, fontWeight: "900", letterSpacing: 1 },
  whatsappTitle: { color: COLORS.white, fontSize: 19, lineHeight: 25, fontWeight: "900" },
  whatsappBody: { color: "#D1DCF4", fontSize: 11, lineHeight: 17 },
  rows: { gap: 9 },
  row: { minHeight: 70, backgroundColor: COLORS.white, borderRadius: 17, borderWidth: 1, borderColor: COLORS.line, paddingHorizontal: 12, flexDirection: "row", alignItems: "center", gap: 12 },
  rowCopy: { flex: 1, gap: 3 },
  rowTitle: { color: COLORS.ink, fontSize: 12, fontWeight: "800" },
  rowDetail: { color: COLORS.muted, fontSize: 10 },
  quoteCard: { padding: 17, borderRadius: 21, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.line, gap: 11 },
  quoteIcon: { width: 42, height: 42, borderRadius: 14, alignItems: "center", justifyContent: "center", backgroundColor: COLORS.blueSoft },
  quoteTitle: { color: COLORS.ink, fontSize: 16, lineHeight: 21, fontWeight: "900" },
  quoteBody: { color: COLORS.muted, fontSize: 11, lineHeight: 18 },
  disclaimer: { color: COLORS.muted, fontSize: 9, lineHeight: 14, textAlign: "center", paddingHorizontal: 8 },
  pressed: { opacity: 0.72 },
});

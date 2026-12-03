import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { AppHeader, COLORS, IconBubble, openExternal, SectionHeading } from "@/components/mobile-ui";
import { ScreenContainer } from "@/components/screen-container";
import { COURSES, PRODUCTS, SERVICES, siteLink } from "@/constants/content";

export default function HomeScreen() {
  const router = useRouter();
  const quickServices = SERVICES.slice(0, 4);
  const course = COURSES[0];
  const product = PRODUCTS[0];

  return (
    <ScreenContainer containerClassName="bg-[#F5F9FF]" safeAreaClassName="bg-[#F5F9FF]">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <AppHeader />
        <View style={styles.hero}>
          <View style={styles.heroOrb} />
          <View style={styles.heroKicker}><View style={styles.kickerDot} /><Text style={styles.kickerText}>AUDIOVISUEL · DIGITAL · FORMATION</Text></View>
          <Text style={styles.heroTitle}>Nous transformons vos idées en expériences.</Text>
          <Text style={styles.heroBody}>Création, diffusion, apprentissage et commerce — découvrez tous les univers du groupe.</Text>
          <View style={styles.heroActions}>
            <Pressable onPress={() => router.push("/contact")} style={({ pressed }) => [styles.heroButton, pressed && styles.pressed]}><Text style={styles.heroButtonText}>Parler de mon projet</Text><Ionicons name="arrow-forward" size={17} color={COLORS.navy} /></Pressable>
            <Pressable accessibilityRole="button" onPress={() => openExternal("https://wa.me/242065147090?text=Bonjour%20STORY%20MAKERS%20GROUP%2C%20je%20souhaite%20avoir%20des%20informations.")} style={styles.whatsappLink}><Ionicons name="logo-whatsapp" size={19} color="#7EE3A5" /><Text style={styles.whatsappText}>WhatsApp</Text></Pressable>
          </View>
          <View style={styles.heroFooter}><Ionicons name="location-outline" size={14} color="#A9C7FF" /><Text style={styles.heroFooterText}>Pointe-Noire, Congo · et bien au-delà</Text></View>
        </View>

        <View><SectionHeading eyebrow="Tout au même endroit" title="Explorez nos univers" actionLabel="Tout voir" onAction={() => router.push("/services")} />
          <View style={styles.serviceGrid}>{quickServices.map((item) => <Pressable key={item.title} onPress={() => openExternal(siteLink(item.path))} style={({ pressed }) => [styles.serviceCard, pressed && styles.pressed]}><IconBubble name={item.icon} background={item.accent} /><Text style={styles.serviceTitle}>{item.title}</Text><Text style={styles.serviceCaption} numberOfLines={2}>{item.description}</Text><Ionicons name="open-outline" size={17} color={COLORS.blue} style={styles.cardArrow} /></Pressable>)}</View>
        </View>

        <View><SectionHeading eyebrow="Apprendre & progresser" title="Une formation à la une" actionLabel="Catalogue" onAction={() => router.push("/discover")} />
          <Pressable onPress={() => openExternal(siteLink("formations.html"))} style={({ pressed }) => [styles.featureCard, pressed && styles.pressed]}><View style={styles.featureIcon}><Ionicons name="color-palette-outline" size={23} color={COLORS.navy} /></View><View style={styles.featureTag}><Text style={styles.featureTagText}>FORMATION VEDETTE</Text></View><Text style={styles.featureTitle}>{course.title}</Text><Text style={styles.featureBody}>{course.detail}. Stage court possible selon conditions.</Text><View style={styles.featureBottom}><Text style={styles.price}>{course.price}</Text><Text style={styles.textLink}>Découvrir <Ionicons name="arrow-forward" size={13} color={COLORS.blue} /></Text></View></Pressable>
        </View>

        <View><SectionHeading eyebrow="Pour créer et entreprendre" title="À découvrir aussi" actionLabel="Marketplace" onAction={() => openExternal(siteLink("marketplace.html"))} />
          <Pressable onPress={() => openExternal(siteLink("marketplace.html"))} style={({ pressed }) => [styles.productCard, pressed && styles.pressed]}><IconBubble name="layers-outline" color="#178F4B" background="#E7F8EE" size={46} /><View style={styles.productCopy}><Text style={styles.productCategory}>{product.category.toUpperCase()}</Text><Text style={styles.productTitle}>{product.title}</Text><Text style={styles.productDetail}>{product.price} · {product.detail}</Text></View><Ionicons name="chevron-forward" size={19} color={COLORS.muted} /></Pressable>
          <Text style={styles.disclaimer}>Offres et tarifs affichés à titre indicatif. Vérifiez les informations sur le site officiel.</Text>
        </View>

        <View style={styles.bottomCallout}><View style={{ flex: 1 }}><Text style={styles.calloutTitle}>Un besoin précis ?</Text><Text style={styles.calloutBody}>L’équipe vous oriente vers le bon service.</Text></View><Pressable accessibilityRole="button" onPress={() => router.push("/contact")} style={styles.calloutButton}><Ionicons name="arrow-forward" size={20} color={COLORS.white} /></Pressable></View>
        <View style={styles.footer}><Image source={require("@/assets/images/logo-s.png")} style={styles.footerLogo} resizeMode="contain" /><Text style={styles.footerText}>Créer · Diffuser · Entreprendre</Text></View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { width: "100%", maxWidth: 560, alignSelf: "center", paddingHorizontal: 20, paddingTop: 9, paddingBottom: 32, gap: 25 },
  hero: { overflow: "hidden", position: "relative", backgroundColor: COLORS.navy, borderRadius: 26, padding: 23, minHeight: 290, justifyContent: "center" },
  heroOrb: { position: "absolute", width: 190, height: 190, borderRadius: 95, right: -66, top: -64, backgroundColor: COLORS.blueDark, opacity: 0.72 },
  heroKicker: { flexDirection: "row", alignItems: "center", gap: 7, marginBottom: 16 },
  kickerDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: COLORS.amber },
  kickerText: { color: "#B8CEF8", fontSize: 9, fontWeight: "800", letterSpacing: 0.9 },
  heroTitle: { maxWidth: 350, color: COLORS.white, fontSize: 29, lineHeight: 35, fontWeight: "900", letterSpacing: -0.8 },
  heroBody: { maxWidth: 340, marginTop: 12, color: "#D1DCF4", fontSize: 13, lineHeight: 20 },
  heroActions: { flexDirection: "row", alignItems: "center", flexWrap: "wrap", gap: 10, marginTop: 20 },
  heroButton: { minHeight: 44, paddingHorizontal: 14, borderRadius: 13, backgroundColor: COLORS.white, flexDirection: "row", alignItems: "center", gap: 8 },
  heroButtonText: { color: COLORS.navy, fontSize: 11, fontWeight: "900" },
  whatsappLink: { minHeight: 42, flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 6 },
  whatsappText: { color: "#E6EFFF", fontWeight: "800", fontSize: 12 },
  heroFooter: { marginTop: 18, flexDirection: "row", alignItems: "center", gap: 5 },
  heroFooterText: { color: "#A9C7FF", fontSize: 10, fontWeight: "600" },
  serviceGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", rowGap: 11 },
  serviceCard: { width: "48.5%", minHeight: 152, backgroundColor: COLORS.white, padding: 14, borderRadius: 19, borderWidth: 1, borderColor: COLORS.line },
  serviceTitle: { color: COLORS.ink, fontSize: 13, lineHeight: 18, fontWeight: "800", marginTop: 10, paddingRight: 8 },
  serviceCaption: { color: COLORS.muted, fontSize: 10, lineHeight: 15, marginTop: 4, paddingRight: 10 },
  cardArrow: { position: "absolute", right: 12, top: 13 },
  featureCard: { backgroundColor: COLORS.white, borderRadius: 21, padding: 17, borderWidth: 1, borderColor: COLORS.line },
  featureIcon: { width: 42, height: 42, borderRadius: 14, backgroundColor: "#FFF4D6", alignItems: "center", justifyContent: "center" },
  featureTag: { position: "absolute", right: 16, top: 18, backgroundColor: "#FFF4D6", borderRadius: 7, paddingHorizontal: 8, paddingVertical: 5 },
  featureTagText: { color: "#8A5A00", fontSize: 8, fontWeight: "900", letterSpacing: 0.5 },
  featureTitle: { color: COLORS.ink, fontSize: 16, lineHeight: 21, fontWeight: "900", marginTop: 13 },
  featureBody: { color: COLORS.muted, fontSize: 11, lineHeight: 17, marginTop: 5 },
  featureBottom: { marginTop: 14, paddingTop: 12, borderTopWidth: 1, borderTopColor: COLORS.line, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  price: { color: COLORS.navy, fontSize: 14, fontWeight: "900" },
  textLink: { color: COLORS.blue, fontSize: 11, fontWeight: "800" },
  productCard: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14, borderRadius: 18, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.line },
  productCopy: { flex: 1, gap: 3 },
  productCategory: { color: COLORS.blue, fontSize: 8, fontWeight: "900", letterSpacing: 0.8 },
  productTitle: { color: COLORS.ink, fontSize: 12, lineHeight: 17, fontWeight: "800" },
  productDetail: { color: COLORS.muted, fontSize: 10, lineHeight: 15 },
  disclaimer: { color: COLORS.muted, fontSize: 9, lineHeight: 14, marginTop: 8, paddingHorizontal: 2 },
  bottomCallout: { flexDirection: "row", alignItems: "center", gap: 16, padding: 18, borderRadius: 20, backgroundColor: COLORS.blueSoft },
  calloutTitle: { color: COLORS.navy, fontSize: 15, fontWeight: "900" },
  calloutBody: { color: COLORS.muted, fontSize: 11, marginTop: 3 },
  calloutButton: { width: 42, height: 42, borderRadius: 14, backgroundColor: COLORS.blue, alignItems: "center", justifyContent: "center" },
  footer: { alignItems: "center", gap: 7, paddingTop: 5 },
  footerLogo: { width: 90, height: 70 },
  footerText: { color: COLORS.muted, fontSize: 10, fontWeight: "700", letterSpacing: 0.8 },
  pressed: { opacity: 0.78 },
});

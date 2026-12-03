import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { ActionButton, AppHeader, COLORS, IconBubble, openExternal, Page, SectionHeading } from "@/components/mobile-ui";
import { COURSES, PRODUCTS, siteLink } from "@/constants/content";

export default function DiscoverScreen() {
  return (
    <Page>
      <AppHeader />
      <View style={styles.intro}><Text style={styles.eyebrow}>APPRENDRE · CRÉER · ENTREPRENDRE</Text><Text style={styles.title}>Des idées pour la suite.</Text><Text style={styles.body}>Parcourez les formations et ressources disponibles chez Story Makers Group.</Text></View>

      <View>
        <SectionHeading eyebrow="Formations pratiques" title="Apprenez à votre rythme" actionLabel="Tout le catalogue" onAction={() => openExternal(siteLink("formations.html"))} />
        <Pressable onPress={() => openExternal(siteLink("formations.html"))} style={({ pressed }) => [styles.featured, pressed && styles.pressed]}>
          <View style={styles.featuredTop}><IconBubble name="color-palette-outline" color="#8A5A00" background="#FFF4D6" size={48} /><View style={styles.pill}><Text style={styles.pillText}>À LA UNE</Text></View></View>
          <Text style={styles.courseTitle}>{COURSES[0].title}</Text>
          <Text style={styles.courseDescription}>{COURSES[0].detail}. Stage court possible selon conditions.</Text>
          <View style={styles.priceRow}><Text style={styles.price}>{COURSES[0].price}</Text><Text style={styles.arrowLabel}>Voir la formation <Ionicons name="arrow-forward" size={14} color={COLORS.blue} /></Text></View>
        </Pressable>
        <View style={styles.courseList}>
          {COURSES.slice(1).map((course) => (
            <Pressable key={course.title} onPress={() => openExternal(siteLink("formations.html"))} style={({ pressed }) => [styles.listCard, pressed && styles.pressed]}>
              <IconBubble name={course.category === "Vidéo" ? "videocam-outline" : "sparkles-outline"} size={40} />
              <View style={styles.listCopy}><Text style={styles.category}>{course.category.toUpperCase()}</Text><Text style={styles.listTitle}>{course.title}</Text><Text style={styles.detail}>{course.price} · {course.detail}</Text></View>
              <Ionicons name="chevron-forward" size={18} color={COLORS.muted} />
            </Pressable>
          ))}
        </View>
        <Text style={styles.note}>Les inscriptions et les moyens de paiement sont gérés sur le site officiel.</Text>
      </View>

      <View>
        <SectionHeading eyebrow="Ressources créatives" title="La marketplace" actionLabel="Voir la boutique" onAction={() => openExternal(siteLink("marketplace.html"))} />
        <View style={styles.productList}>
          {PRODUCTS.map((product, index) => (
            <Pressable key={product.title} onPress={() => openExternal(siteLink("marketplace.html"))} style={({ pressed }) => [styles.productCard, pressed && styles.pressed]}>
              <View style={[styles.productMark, index === 1 && { backgroundColor: "#EEF1FF" }, index === 2 && { backgroundColor: "#FFF1F2" }]}><Ionicons name={index === 2 ? "videocam-outline" : "layers-outline"} size={20} color={index === 1 ? COLORS.navy : index === 2 ? "#BA3655" : "#178F4B"} /></View>
              <View style={styles.listCopy}><Text style={styles.category}>{product.category.toUpperCase()}</Text><Text style={styles.listTitle}>{product.title}</Text><Text style={styles.detail}>{product.detail}</Text></View>
              <View style={styles.productPrice}><Text style={styles.priceSmall}>{product.price.split(" ")[0]}</Text><Text style={styles.currency}>FCFA</Text></View>
            </Pressable>
          ))}
        </View>
        <View style={styles.shopFooter}><Text style={styles.shopFooterText}>Consultez les disponibilités et modalités de commande sur la marketplace.</Text><ActionButton label="Ouvrir la marketplace" icon="open-outline" onPress={() => openExternal(siteLink("marketplace.html"))} variant="outline" /></View>
      </View>
    </Page>
  );
}

const styles = StyleSheet.create({
  intro: { gap: 7, paddingTop: 2 },
  eyebrow: { color: COLORS.blue, fontSize: 9, fontWeight: "900", letterSpacing: 1 },
  title: { color: COLORS.ink, fontSize: 27, lineHeight: 33, fontWeight: "900", letterSpacing: -0.6 },
  body: { color: COLORS.muted, fontSize: 13, lineHeight: 19 },
  featured: { backgroundColor: COLORS.white, borderRadius: 21, borderWidth: 1, borderColor: COLORS.line, padding: 16 },
  featuredTop: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  pill: { borderRadius: 7, paddingHorizontal: 9, paddingVertical: 5, backgroundColor: "#FFF4D6" },
  pillText: { color: "#8A5A00", fontSize: 8, fontWeight: "900", letterSpacing: 0.5 },
  courseTitle: { color: COLORS.ink, fontSize: 16, lineHeight: 22, fontWeight: "900", marginTop: 13 },
  courseDescription: { color: COLORS.muted, fontSize: 11, lineHeight: 17, marginTop: 5 },
  priceRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", borderTopWidth: 1, borderTopColor: COLORS.line, marginTop: 14, paddingTop: 12 },
  price: { color: COLORS.navy, fontSize: 14, fontWeight: "900" },
  arrowLabel: { color: COLORS.blue, fontSize: 10, fontWeight: "800" },
  courseList: { gap: 9, marginTop: 10 },
  listCard: { minHeight: 77, flexDirection: "row", alignItems: "center", gap: 11, padding: 12, borderRadius: 17, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.line },
  listCopy: { flex: 1, gap: 3 },
  category: { color: COLORS.blue, fontSize: 8, fontWeight: "900", letterSpacing: 0.8 },
  listTitle: { color: COLORS.ink, fontSize: 11, fontWeight: "800", lineHeight: 15 },
  detail: { color: COLORS.muted, fontSize: 9, lineHeight: 14 },
  note: { color: COLORS.muted, fontSize: 9, lineHeight: 14, marginTop: 8 },
  productList: { gap: 9 },
  productCard: { minHeight: 78, padding: 11, borderRadius: 17, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.line, flexDirection: "row", alignItems: "center", gap: 10 },
  productMark: { width: 40, height: 40, borderRadius: 13, backgroundColor: "#E7F8EE", alignItems: "center", justifyContent: "center" },
  productPrice: { alignItems: "flex-end", paddingLeft: 4 },
  priceSmall: { color: COLORS.navy, fontSize: 12, fontWeight: "900" },
  currency: { color: COLORS.muted, fontSize: 8, fontWeight: "700" },
  shopFooter: { marginTop: 12, gap: 11, padding: 14, backgroundColor: "#E6EFFF", borderRadius: 17 },
  shopFooterText: { color: COLORS.muted, fontSize: 11, lineHeight: 17 },
  pressed: { opacity: 0.74 },
});

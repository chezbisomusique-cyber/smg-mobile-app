import { Tabs } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { HapticTab } from "@/components/haptic-tab";
import { Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "@/components/mobile-ui";

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const bottomPadding = Platform.OS === "web" ? 12 : Math.max(insets.bottom, 8);
  const tabBarHeight = 58 + bottomPadding;

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: COLORS.blue,
        tabBarInactiveTintColor: "#7B879D",
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: {
          paddingTop: 7,
          paddingBottom: bottomPadding,
          height: tabBarHeight,
          backgroundColor: "#FFFFFF",
          borderTopColor: COLORS.line,
          borderTopWidth: 1,
          elevation: 0,
          shadowOpacity: 0,
        },
        tabBarLabelStyle: { fontSize: 10, fontWeight: "700", marginTop: 1 },
        tabBarItemStyle: { paddingTop: 1 },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Accueil",
          tabBarIcon: ({ color, size }) => <Ionicons size={size ?? 21} name="home-outline" color={String(color)} />,
        }}
      />
      <Tabs.Screen name="services" options={{ title: "Univers", tabBarIcon: ({ color, size }) => <Ionicons size={size ?? 21} name="grid-outline" color={String(color)} /> }} />
      <Tabs.Screen name="discover" options={{ title: "Découvrir", tabBarIcon: ({ color, size }) => <Ionicons size={size ?? 21} name="compass-outline" color={String(color)} /> }} />
      <Tabs.Screen name="contact" options={{ title: "Contact", tabBarIcon: ({ color, size }) => <Ionicons size={size ?? 21} name="chatbubble-ellipses-outline" color={String(color)} /> }} />
    </Tabs>
  );
}

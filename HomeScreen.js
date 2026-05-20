// src/screens/HomeScreen.js
import React from "react";
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
} from "react-native";
import { signOut } from "firebase/auth";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { auth } from "../config/firebase";
import { useAuth } from "../hooks/useAuth";
import { useTheme } from "../hooks/useTheme";
import { COLORS } from "../config/theme";
import Card from "../components/Card";

const FEATURES = [
  { icon: "document-text", label: "My Notes", color: COLORS.primary, screen: "Notes" },
  { icon: "settings", label: "Settings", color: COLORS.secondary, screen: "Settings" },
  { icon: "compass", label: "Explore", color: COLORS.accent, screen: "Explore" },
];

export default function HomeScreen({ navigation }) {
  const { user } = useAuth();
  const { theme, isDark } = useTheme();

  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      {/* Gradient Header */}
      <LinearGradient colors={["#4F46E5", "#6C63FF", "#06B6D4"]} style={styles.banner}>
        <View style={styles.bannerTop}>
          <View>
            <Text style={styles.greeting}>Good day! 👋</Text>
            <Text style={styles.email} numberOfLines={1}>{user?.email}</Text>
          </View>
          <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
            <Ionicons name="log-out-outline" size={22} color="#fff" />
          </TouchableOpacity>
        </View>
        <Text style={styles.bannerSub}>What would you like to do today?</Text>
      </LinearGradient>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Quick Stats */}
        <View style={styles.statsRow}>
          {[
            { label: "Tasks", value: "12", icon: "checkmark-circle" },
            { label: "Notes", value: "8", icon: "document-text" },
            { label: "Streak", value: "5d", icon: "flame" },
          ].map((s, i) => (
            <Card key={i} style={styles.statCard}>
              <Ionicons name={s.icon} size={24} color={COLORS.primary} />
              <Text style={[styles.statVal, { color: theme.text }]}>{s.value}</Text>
              <Text style={[styles.statLabel, { color: theme.subText }]}>{s.label}</Text>
            </Card>
          ))}
        </View>

        {/* Feature Cards */}
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Quick Access</Text>
        {FEATURES.map((f, i) => (
          <TouchableOpacity
            key={i}
            onPress={() => navigation.navigate(f.screen)}
            activeOpacity={0.85}
          >
            <Card style={styles.featureCard}>
              <View style={[styles.featureIcon, { backgroundColor: f.color + "20" }]}>
                <Ionicons name={f.icon} size={28} color={f.color} />
              </View>
              <View style={styles.featureText}>
                <Text style={[styles.featureLabel, { color: theme.text }]}>{f.label}</Text>
                <Text style={[styles.featureSub, { color: theme.subText }]}>
                  Tap to open →
                </Text>
              </View>
            </Card>
          </TouchableOpacity>
        ))}

        {/* Info Card */}
        <Card style={{ marginTop: 4 }}>
          <Text style={[styles.infoTitle, { color: theme.text }]}>📚 Study Tip of the Day</Text>
          <Text style={[styles.infoBody, { color: theme.subText }]}>
            Use the Pomodoro Technique: study for 25 minutes, then take a 5-minute break. 
            Your brain will retain more information!
          </Text>
        </Card>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  banner: {
    paddingTop: 56, paddingBottom: 28, paddingHorizontal: 20,
    borderBottomLeftRadius: 28, borderBottomRightRadius: 28,
  },
  bannerTop: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 8 },
  greeting: { color: "rgba(255,255,255,0.75)", fontSize: 14, marginBottom: 2 },
  email: { color: "#fff", fontSize: 17, fontWeight: "800", maxWidth: 240 },
  logoutBtn: {
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 12, padding: 10,
  },
  bannerSub: { color: "rgba(255,255,255,0.65)", fontSize: 13 },
  scroll: { flex: 1, padding: 16 },
  statsRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
  statCard: { flex: 1, marginHorizontal: 4, alignItems: "center", paddingVertical: 14 },
  statVal: { fontSize: 20, fontWeight: "900", marginTop: 6 },
  statLabel: { fontSize: 11, marginTop: 2 },
  sectionTitle: { fontSize: 18, fontWeight: "800", marginTop: 8, marginBottom: 4, marginLeft: 4 },
  featureCard: { flexDirection: "row", alignItems: "center" },
  featureIcon: { width: 52, height: 52, borderRadius: 16, alignItems: "center", justifyContent: "center", marginRight: 16 },
  featureLabel: { fontSize: 16, fontWeight: "700" },
  featureSub: { fontSize: 13, marginTop: 2 },
  infoTitle: { fontSize: 15, fontWeight: "700", marginBottom: 8 },
  infoBody: { fontSize: 14, lineHeight: 22 },
});

// src/screens/SettingsScreen.js
import React, { useState } from "react";
import {
  View, Text, StyleSheet, ScrollView, Switch, Alert, TouchableOpacity,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../hooks/useTheme";
import { useAuth } from "../hooks/useAuth";
import { COLORS } from "../config/theme";
import Header from "../components/Header";
import Card from "../components/Card";
import AppInput from "../components/AppInput";
import AppButton from "../components/AppButton";

const STORAGE_KEY = "@student_prefs";

const SUBJECTS = ["Mathematics", "Physics", "Computer Science", "Chemistry", "Biology", "English", "History"];

export default function SettingsScreen() {
  const { theme, isDark, toggleTheme } = useTheme();
  const { user } = useAuth();
  const [username, setUsername] = useState("");
  const [favoriteSubject, setFavoriteSubject] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(false);

  const saveData = async () => {
    if (!username.trim()) { Alert.alert("Error", "Username is required."); return; }
    setSaving(true);
    try {
      const prefs = { username: username.trim(), isDark, favoriteSubject };
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
      Alert.alert("✅ Saved", "Your preferences have been saved locally.");
    } catch (e) {
      Alert.alert("Error", "Failed to save preferences.");
    }
    setSaving(false);
  };

  const loadData = async () => {
    setLoading(true);
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) {
        const prefs = JSON.parse(raw);
        setUsername(prefs.username || "");
        setFavoriteSubject(prefs.favoriteSubject || "");
        setLoaded(true);
        Alert.alert("✅ Loaded", "Your preferences have been loaded.");
      } else {
        Alert.alert("Info", "No saved preferences found.");
      }
    } catch (e) {
      Alert.alert("Error", "Failed to load preferences.");
    }
    setLoading(false);
  };

  const clearData = async () => {
    Alert.alert("Clear Data", "This will delete all saved preferences.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Clear", style: "destructive",
        onPress: async () => {
          try {
            await AsyncStorage.removeItem(STORAGE_KEY);
            setUsername("");
            setFavoriteSubject("");
            setLoaded(false);
            Alert.alert("✅ Cleared", "All preferences cleared.");
          } catch {
            Alert.alert("Error", "Failed to clear data.");
          }
        },
      },
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <Header title="Settings" subtitle="Profile & Preferences" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Profile Info */}
        <Text style={[styles.section, { color: theme.subText }]}>PROFILE</Text>
        <Card>
          <View style={styles.avatarRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {username ? username[0].toUpperCase() : user?.email?.[0]?.toUpperCase() || "?"}
              </Text>
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={[styles.name, { color: theme.text }]}>
                {username || "Set your username"}
              </Text>
              <Text style={[styles.email, { color: theme.subText }]}>{user?.email}</Text>
            </View>
          </View>
          <AppInput
            label="Username"
            value={username}
            onChangeText={setUsername}
            placeholder="Enter your name"
          />
        </Card>

        {/* Appearance */}
        <Text style={[styles.section, { color: theme.subText }]}>APPEARANCE</Text>
        <Card>
          <View style={styles.row}>
            <Ionicons name={isDark ? "moon" : "sunny"} size={22} color={COLORS.accent} />
            <Text style={[styles.rowLabel, { color: theme.text }]}>
              {isDark ? "Dark Mode" : "Light Mode"}
            </Text>
            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{ false: theme.border, true: COLORS.primary }}
              thumbColor="#fff"
            />
          </View>
        </Card>

        {/* Favorite Subject */}
        <Text style={[styles.section, { color: theme.subText }]}>FAVORITE SUBJECT</Text>
        <Card>
          <View style={styles.subjectsGrid}>
            {SUBJECTS.map((s) => (
              <TouchableOpacity
                key={s}
                onPress={() => setFavoriteSubject(s)}
                style={[
                  styles.subjectChip,
                  {
                    backgroundColor: favoriteSubject === s ? COLORS.primary : theme.input,
                    borderColor: favoriteSubject === s ? COLORS.primary : theme.border,
                  },
                ]}
              >
                <Text style={[
                  styles.subjectText,
                  { color: favoriteSubject === s ? "#fff" : theme.text },
                ]}>
                  {s}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Card>

        {/* Action Buttons */}
        <Text style={[styles.section, { color: theme.subText }]}>DATA MANAGEMENT</Text>
        <Card>
          <AppButton title="💾 Save Preferences" onPress={saveData} loading={saving} />
          <AppButton title="📂 Load Preferences" onPress={loadData} loading={loading}
            color={COLORS.secondary} />
          <AppButton title="🗑️ Clear All Data" onPress={clearData}
            outline color={COLORS.danger} />
        </Card>

        {loaded && (
          <Card style={{ borderColor: COLORS.success + "50", borderWidth: 2 }}>
            <View style={styles.row}>
              <Ionicons name="checkmark-circle" size={20} color={COLORS.success} />
              <Text style={[styles.rowLabel, { color: COLORS.success }]}>
                Preferences loaded successfully
              </Text>
            </View>
          </Card>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: 16, paddingBottom: 100 },
  section: { fontSize: 12, fontWeight: "700", letterSpacing: 1, marginTop: 16, marginBottom: 4, marginLeft: 4 },
  avatarRow: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
  avatar: {
    width: 52, height: 52, borderRadius: 26,
    backgroundColor: COLORS.primary,
    alignItems: "center", justifyContent: "center",
  },
  avatarText: { color: "#fff", fontSize: 22, fontWeight: "800" },
  name: { fontSize: 16, fontWeight: "700" },
  email: { fontSize: 13, marginTop: 2 },
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  rowLabel: { flex: 1, fontSize: 15, fontWeight: "600" },
  subjectsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  subjectChip: {
    paddingHorizontal: 14, paddingVertical: 8,
    borderRadius: 20, borderWidth: 1.5,
  },
  subjectText: { fontSize: 13, fontWeight: "600" },
});

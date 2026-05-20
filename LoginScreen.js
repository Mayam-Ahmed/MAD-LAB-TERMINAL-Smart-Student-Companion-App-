// src/screens/LoginScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from "react-native";
import { signInWithEmailAndPassword } from "firebase/auth";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { auth } from "../config/firebase";
import AppInput from "../components/AppInput";
import AppButton from "../components/AppButton";
import { COLORS } from "../config/theme";
import { useTheme } from "../hooks/useTheme";

export default function LoginScreen({ navigation }) {
  const { theme } = useTheme();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const validate = () => {
    if (!email.trim()) return "Email is required.";
    if (!/\S+@\S+\.\S+/.test(email)) return "Enter a valid email.";
    if (!password) return "Password is required.";
    if (password.length < 6) return "Password must be at least 6 characters.";
    return null;
  };

  const handleLogin = async () => {
    const err = validate();
    if (err) { setError(err); return; }
    setError("");
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      // Navigation handled by auth state in App.js
    } catch (e) {
      const msg =
        e.code === "auth/user-not-found"
          ? "No account found with this email."
          : e.code === "auth/wrong-password"
          ? "Incorrect password."
          : e.code === "auth/invalid-email"
          ? "Invalid email address."
          : e.code === "auth/too-many-requests"
          ? "Too many attempts. Try again later."
          : "Login failed. Please try again.";
      setError(msg);
    }
    setLoading(false);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <LinearGradient
        colors={["#0F172A", "#1E1B4B", "#0F172A"]}
        style={styles.gradient}
      >
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          {/* Logo/Hero */}
          <View style={styles.hero}>
            <View style={styles.logoBox}>
              <Ionicons name="school" size={40} color="#fff" />
            </View>
            <Text style={styles.appName}>StudyMate</Text>
            <Text style={styles.tagline}>Smart Student Companion</Text>
          </View>

          {/* Card */}
          <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.cardTitle, { color: theme.text }]}>Welcome Back 👋</Text>
            <Text style={[styles.cardSub, { color: theme.subText }]}>Sign in to your account</Text>

            <AppInput
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="student@university.com"
              autoCapitalize="none"
              keyboardType="email-address"
            />
            <AppInput
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Your password"
              secureTextEntry
            />

            {error ? (
              <View style={styles.errorBox}>
                <Ionicons name="alert-circle" size={16} color={COLORS.danger} />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            <AppButton title="Sign In" onPress={handleLogin} loading={loading} style={{ marginTop: 8 }} />

            <TouchableOpacity
              onPress={() => navigation.navigate("Signup")}
              style={styles.signupLink}
            >
              <Text style={[styles.signupText, { color: theme.subText }]}>
                Don't have an account?{" "}
                <Text style={{ color: COLORS.primary, fontWeight: "700" }}>Sign Up</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  scroll: { flexGrow: 1, justifyContent: "center", padding: 24 },
  hero: { alignItems: "center", marginBottom: 32 },
  logoBox: {
    width: 80, height: 80, borderRadius: 24,
    backgroundColor: COLORS.primary,
    alignItems: "center", justifyContent: "center",
    marginBottom: 12,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 10,
  },
  appName: { fontSize: 32, fontWeight: "900", color: "#fff", letterSpacing: -1 },
  tagline: { fontSize: 14, color: "#94A3B8", marginTop: 4 },
  card: {
    borderRadius: 24, padding: 24,
    borderWidth: 1,
    shadowColor: "#000", shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3, shadowRadius: 16, elevation: 8,
  },
  cardTitle: { fontSize: 24, fontWeight: "800", marginBottom: 4 },
  cardSub: { fontSize: 14, marginBottom: 20 },
  errorBox: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "#FEE2E2", borderRadius: 8,
    padding: 10, marginVertical: 6, gap: 6,
  },
  errorText: { color: COLORS.danger, fontSize: 13, flex: 1 },
  signupLink: { alignItems: "center", marginTop: 16 },
  signupText: { fontSize: 14 },
});

// src/screens/SplashScreen.js
import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Animated } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../config/theme";

export default function SplashScreen() {
  const scale = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const slideUp = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.spring(scale, { toValue: 1, useNativeDriver: true, tension: 60 }),
      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration: 400, useNativeDriver: true }),
        Animated.timing(slideUp, { toValue: 0, duration: 400, useNativeDriver: true }),
      ]),
    ]).start();
  }, []);

  return (
    <LinearGradient colors={["#0F172A", "#1E1B4B", "#0F172A"]} style={styles.container}>
      <Animated.View style={[styles.logoBox, { transform: [{ scale }] }]}>
        <Ionicons name="school" size={52} color="#fff" />
      </Animated.View>
      <Animated.View style={{ opacity, transform: [{ translateY: slideUp }] }}>
        <Text style={styles.name}>StudyMate</Text>
        <Text style={styles.tagline}>Smart Student Companion</Text>
      </Animated.View>
      <View style={styles.dots}>
        {[0, 1, 2].map((i) => (
          <View key={i} style={[styles.dot, i === 1 && styles.dotActive]} />
        ))}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  logoBox: {
    width: 100, height: 100, borderRadius: 30,
    backgroundColor: COLORS.primary,
    alignItems: "center", justifyContent: "center",
    marginBottom: 24,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.6, shadowRadius: 20, elevation: 12,
  },
  name: { fontSize: 38, fontWeight: "900", color: "#fff", textAlign: "center", letterSpacing: -1 },
  tagline: { fontSize: 15, color: "#94A3B8", textAlign: "center", marginTop: 6 },
  dots: { position: "absolute", bottom: 60, flexDirection: "row", gap: 8 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#334155" },
  dotActive: { backgroundColor: COLORS.primary, width: 24 },
});

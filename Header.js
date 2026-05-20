// src/components/Header.js
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../hooks/useTheme";
import { COLORS } from "../config/theme";

export default function Header({ title, subtitle, rightIcon, onRightPress }) {
  const { theme, toggleTheme, isDark } = useTheme();
  return (
    <View style={[styles.header, { backgroundColor: theme.card, borderBottomColor: theme.border }]}>
      <View style={styles.left}>
        <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
        {subtitle ? (
          <Text style={[styles.subtitle, { color: theme.subText }]}>{subtitle}</Text>
        ) : null}
      </View>
      <View style={styles.right}>
        <TouchableOpacity onPress={toggleTheme} style={styles.iconBtn}>
          <Ionicons
            name={isDark ? "sunny" : "moon"}
            size={22}
            color={COLORS.accent}
          />
        </TouchableOpacity>
        {rightIcon && (
          <TouchableOpacity onPress={onRightPress} style={styles.iconBtn}>
            <Ionicons name={rightIcon} size={22} color={COLORS.primary} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  left: { flex: 1 },
  title: { fontSize: 22, fontWeight: "800", letterSpacing: -0.5 },
  subtitle: { fontSize: 13, marginTop: 2 },
  right: { flexDirection: "row", alignItems: "center" },
  iconBtn: { marginLeft: 14, padding: 4 },
});

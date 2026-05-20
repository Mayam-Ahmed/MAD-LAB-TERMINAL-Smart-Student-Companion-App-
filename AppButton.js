// src/components/AppButton.js
import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { COLORS } from "../config/theme";

export default function AppButton({
  title,
  onPress,
  loading = false,
  color = COLORS.primary,
  textColor = "#fff",
  style,
  outline = false,
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={loading}
      style={[
        styles.btn,
        {
          backgroundColor: outline ? "transparent" : color,
          borderColor: color,
          borderWidth: outline ? 2 : 0,
        },
        style,
      ]}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={outline ? color : textColor} />
      ) : (
        <Text style={[styles.text, { color: outline ? color : textColor }]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 6,
  },
  text: {
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});

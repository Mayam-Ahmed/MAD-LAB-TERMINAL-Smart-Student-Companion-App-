// src/components/AppInput.js
import React from "react";
import { View, TextInput, Text, StyleSheet } from "react-native";
import { useTheme } from "../hooks/useTheme";
import { COLORS } from "../config/theme";

export default function AppInput({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  multiline = false,
  numberOfLines,
  keyboardType = "default",
  autoCapitalize = "sentences",
}) {
  const { theme } = useTheme();
  return (
    <View style={styles.wrapper}>
      {label ? (
        <Text style={[styles.label, { color: theme.subText }]}>{label}</Text>
      ) : null}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.subText}
        secureTextEntry={secureTextEntry}
        multiline={multiline}
        numberOfLines={numberOfLines}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        style={[
          styles.input,
          {
            backgroundColor: theme.input,
            color: theme.text,
            borderColor: theme.border,
            height: multiline ? numberOfLines * 22 + 24 : 52,
            textAlignVertical: multiline ? "top" : "center",
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginVertical: 6 },
  label: { fontSize: 13, fontWeight: "600", marginBottom: 6, marginLeft: 2 },
  input: {
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1.5,
    fontSize: 15,
  },
});

// src/config/theme.js
export const COLORS = {
  primary: "#6C63FF",
  primaryDark: "#4F46E5",
  secondary: "#06B6D4",
  accent: "#F59E0B",
  success: "#10B981",
  danger: "#EF4444",
  warning: "#F59E0B",

  // Dark theme
  darkBg: "#0F172A",
  darkCard: "#1E293B",
  darkBorder: "#334155",
  darkText: "#F1F5F9",
  darkSubText: "#94A3B8",
  darkInput: "#1E293B",

  // Light theme
  lightBg: "#F8FAFC",
  lightCard: "#FFFFFF",
  lightBorder: "#E2E8F0",
  lightText: "#0F172A",
  lightSubText: "#64748B",
  lightInput: "#F1F5F9",
};

export const getTheme = (isDark) => ({
  bg: isDark ? COLORS.darkBg : COLORS.lightBg,
  card: isDark ? COLORS.darkCard : COLORS.lightCard,
  border: isDark ? COLORS.darkBorder : COLORS.lightBorder,
  text: isDark ? COLORS.darkText : COLORS.lightText,
  subText: isDark ? COLORS.darkSubText : COLORS.lightSubText,
  input: isDark ? COLORS.darkInput : COLORS.lightInput,
  isDark,
});

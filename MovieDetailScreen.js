// src/screens/MovieDetailScreen.js
import React from "react";
import {
  View, Text, StyleSheet, ScrollView, Image, TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../hooks/useTheme";
import { COLORS } from "../config/theme";

export default function MovieDetailScreen({ route, navigation }) {
  const { theme } = useTheme();
  const { movie } = route.params;

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Backdrop */}
        {movie.backdrop_path ? (
          <Image
            source={{ uri: `https://image.tmdb.org/t/p/w780${movie.backdrop_path}` }}
            style={styles.backdrop}
          />
        ) : (
          <View style={[styles.backdrop, { backgroundColor: theme.card }]}>
            <Ionicons name="film" size={60} color={theme.subText} />
          </View>
        )}

        {/* Back Button */}
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>

        <View style={[styles.content, { backgroundColor: theme.bg }]}>
          {/* Poster + Info Row */}
          <View style={styles.infoRow}>
            {movie.poster_path && (
              <Image
                source={{ uri: `https://image.tmdb.org/t/p/w200${movie.poster_path}` }}
                style={styles.poster}
              />
            )}
            <View style={styles.infoText}>
              <Text style={[styles.title, { color: theme.text }]}>{movie.title}</Text>
              <View style={styles.badgeRow}>
                <View style={[styles.badge, { backgroundColor: COLORS.accent + "20" }]}>
                  <Ionicons name="star" size={12} color={COLORS.accent} />
                  <Text style={[styles.badgeText, { color: COLORS.accent }]}>
                    {movie.vote_average?.toFixed(1)}
                  </Text>
                </View>
                <View style={[styles.badge, { backgroundColor: COLORS.primary + "20" }]}>
                  <Ionicons name="people" size={12} color={COLORS.primary} />
                  <Text style={[styles.badgeText, { color: COLORS.primary }]}>
                    {(movie.vote_count / 1000).toFixed(1)}k
                  </Text>
                </View>
              </View>
              <Text style={[styles.date, { color: theme.subText }]}>📅 {movie.release_date}</Text>
              <Text style={[styles.lang, { color: theme.subText }]}>
                🌐 {movie.original_language?.toUpperCase()}
              </Text>
            </View>
          </View>

          {/* Overview */}
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Overview</Text>
          <Text style={[styles.overview, { color: theme.subText }]}>
            {movie.overview || "No overview available."}
          </Text>

          {/* Popularity */}
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Stats</Text>
          <View style={styles.statsRow}>
            {[
              { label: "Popularity", value: Math.round(movie.popularity), icon: "trending-up" },
              { label: "Adult", value: movie.adult ? "Yes" : "No", icon: "shield" },
            ].map((s, i) => (
              <View key={i} style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
                <Ionicons name={s.icon} size={22} color={COLORS.primary} />
                <Text style={[styles.statVal, { color: theme.text }]}>{s.value}</Text>
                <Text style={[styles.statLabel, { color: theme.subText }]}>{s.label}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  backdrop: { width: "100%", height: 240, alignItems: "center", justifyContent: "center" },
  backBtn: {
    position: "absolute", top: 48, left: 16,
    backgroundColor: "rgba(0,0,0,0.55)",
    borderRadius: 12, padding: 8,
  },
  content: { borderTopLeftRadius: 24, borderTopRightRadius: 24, marginTop: -24, padding: 20 },
  infoRow: { flexDirection: "row", gap: 16, marginBottom: 20 },
  poster: { width: 100, height: 150, borderRadius: 14, marginTop: -40 },
  infoText: { flex: 1, paddingTop: 4 },
  title: { fontSize: 18, fontWeight: "800", marginBottom: 8, lineHeight: 24 },
  badgeRow: { flexDirection: "row", gap: 8, marginBottom: 8 },
  badge: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  badgeText: { fontSize: 12, fontWeight: "700" },
  date: { fontSize: 13, marginBottom: 4 },
  lang: { fontSize: 13 },
  sectionTitle: { fontSize: 16, fontWeight: "800", marginTop: 8, marginBottom: 8 },
  overview: { fontSize: 14, lineHeight: 22 },
  statsRow: { flexDirection: "row", gap: 12, marginTop: 4 },
  statCard: { flex: 1, borderRadius: 16, borderWidth: 1, padding: 16, alignItems: "center" },
  statVal: { fontSize: 18, fontWeight: "800", marginVertical: 4 },
  statLabel: { fontSize: 12 },
});

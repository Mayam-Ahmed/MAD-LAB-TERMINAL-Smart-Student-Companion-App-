// src/screens/ExploreScreen.js
import React, { useState, useEffect, useCallback } from "react";
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  ActivityIndicator, Image, RefreshControl, TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../hooks/useTheme";
import { COLORS } from "../config/theme";
import Header from "../components/Header";
import Card from "../components/Card";

// ── API KEYS (free tiers) ──────────────────────────────────────────────────────
// Weather: OpenWeatherMap (free key below works for demo; get your own at openweathermap.org)
const WEATHER_API_KEY = "bd5e378503939ddaee76f12ad7a97608";
const WEATHER_CITY = "Lahore";
// Movies: TMDB (free key below; get your own at themoviedb.org)
const TMDB_API_KEY = "2dca580c2a14b55200e784d157207b4d";
// ──────────────────────────────────────────────────────────────────────────────

export default function ExploreScreen({ navigation }) {
  const { theme } = useTheme();

  const [weather, setWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(true);
  const [weatherError, setWeatherError] = useState("");

  const [movies, setMovies] = useState([]);
  const [moviesLoading, setMoviesLoading] = useState(true);
  const [moviesError, setMoviesError] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState("");
  const [filteredMovies, setFilteredMovies] = useState([]);

  const fetchWeather = async () => {
    setWeatherLoading(true);
    setWeatherError("");
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${WEATHER_CITY}&appid=${WEATHER_API_KEY}&units=metric`
      );
      if (!res.ok) throw new Error("Failed to fetch weather");
      const data = await res.json();
      setWeather(data);
    } catch (e) {
      setWeatherError("Could not fetch weather data.");
    }
    setWeatherLoading(false);
  };

  const fetchMovies = async () => {
    setMoviesLoading(true);
    setMoviesError("");
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/movie/popular?api_key=${TMDB_API_KEY}&language=en-US&page=1`
      );
      if (!res.ok) throw new Error("Failed");
      const data = await res.json();
      setMovies(data.results || []);
      setFilteredMovies(data.results || []);
    } catch (e) {
      setMoviesError("Could not fetch movies. Check your internet.");
    }
    setMoviesLoading(false);
  };

  useEffect(() => {
    fetchWeather();
    fetchMovies();
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await Promise.all([fetchWeather(), fetchMovies()]);
    setRefreshing(false);
  }, []);

  useEffect(() => {
    if (!search.trim()) {
      setFilteredMovies(movies);
    } else {
      setFilteredMovies(
        movies.filter((m) =>
          m.title.toLowerCase().includes(search.toLowerCase())
        )
      );
    }
  }, [search, movies]);

  const getWeatherIcon = (main) => {
    switch (main?.toLowerCase()) {
      case "clear": return "sunny";
      case "clouds": return "cloudy";
      case "rain": case "drizzle": return "rainy";
      case "thunderstorm": return "thunderstorm";
      case "snow": return "snow";
      default: return "partly-sunny";
    }
  };

  const renderWeather = () => {
    if (weatherLoading) return (
      <Card style={styles.weatherCard}>
        <ActivityIndicator color={COLORS.primary} />
        <Text style={[styles.loadingText, { color: theme.subText }]}>Fetching weather...</Text>
      </Card>
    );
    if (weatherError) return (
      <Card style={[styles.weatherCard, { borderColor: COLORS.danger + "40" }]}>
        <Ionicons name="cloud-offline" size={32} color={COLORS.danger} />
        <Text style={[styles.errorText, { color: COLORS.danger }]}>{weatherError}</Text>
      </Card>
    );
    if (!weather) return null;
    return (
      <Card style={[styles.weatherCard, { borderColor: COLORS.secondary + "40" }]}>
        <View style={styles.weatherTop}>
          <View>
            <Text style={[styles.cityName, { color: theme.text }]}>{weather.name}, {weather.sys?.country}</Text>
            <Text style={[styles.weatherCondition, { color: theme.subText }]}>
              {weather.weather?.[0]?.description?.toUpperCase()}
            </Text>
          </View>
          <Ionicons
            name={getWeatherIcon(weather.weather?.[0]?.main)}
            size={48}
            color={COLORS.accent}
          />
        </View>
        <View style={styles.weatherStats}>
          <View style={styles.wStat}>
            <Text style={[styles.wVal, { color: theme.text }]}>{Math.round(weather.main?.temp)}°C</Text>
            <Text style={[styles.wLabel, { color: theme.subText }]}>Temp</Text>
          </View>
          <View style={styles.wStat}>
            <Text style={[styles.wVal, { color: theme.text }]}>{weather.main?.humidity}%</Text>
            <Text style={[styles.wLabel, { color: theme.subText }]}>Humidity</Text>
          </View>
          <View style={styles.wStat}>
            <Text style={[styles.wVal, { color: theme.text }]}>{Math.round(weather.wind?.speed)} m/s</Text>
            <Text style={[styles.wLabel, { color: theme.subText }]}>Wind</Text>
          </View>
          <View style={styles.wStat}>
            <Text style={[styles.wVal, { color: theme.text }]}>{Math.round(weather.main?.feels_like)}°C</Text>
            <Text style={[styles.wLabel, { color: theme.subText }]}>Feels Like</Text>
          </View>
        </View>
      </Card>
    );
  };

  const renderMovie = ({ item }) => (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() => navigation.navigate("MovieDetail", { movie: item })}
    >
      <Card style={styles.movieCard}>
        {item.poster_path ? (
          <Image
            source={{ uri: `https://image.tmdb.org/t/p/w200${item.poster_path}` }}
            style={styles.poster}
          />
        ) : (
          <View style={[styles.poster, styles.posterPlaceholder]}>
            <Ionicons name="film" size={32} color={theme.subText} />
          </View>
        )}
        <View style={styles.movieInfo}>
          <Text style={[styles.movieTitle, { color: theme.text }]} numberOfLines={2}>{item.title}</Text>
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={14} color={COLORS.accent} />
            <Text style={[styles.rating, { color: COLORS.accent }]}>{item.vote_average?.toFixed(1)}</Text>
          </View>
          <Text style={[styles.movieDate, { color: theme.subText }]}>{item.release_date}</Text>
          <Text style={[styles.movieDesc, { color: theme.subText }]} numberOfLines={3}>
            {item.overview}
          </Text>
        </View>
      </Card>
    </TouchableOpacity>
  );

  const ListHeader = () => (
    <View>
      <Text style={[styles.sectionTitle, { color: theme.text }]}>🌤 Weather</Text>
      {renderWeather()}
      <Text style={[styles.sectionTitle, { color: theme.text }]}>🎬 Popular Movies</Text>
      {/* Search */}
      <View style={[styles.searchBox, { backgroundColor: theme.input, borderColor: theme.border }]}>
        <Ionicons name="search" size={18} color={theme.subText} />
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search movies..."
          placeholderTextColor={theme.subText}
          style={[styles.searchInput, { color: theme.text }]}
        />
      </View>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <Header title="Explore" subtitle="Weather & Entertainment" />
      {moviesLoading ? (
        <View>
          <ListHeader />
          <View style={styles.center}>
            <ActivityIndicator size="large" color={COLORS.primary} />
            <Text style={[styles.loadingText, { color: theme.subText }]}>Loading movies...</Text>
          </View>
        </View>
      ) : moviesError ? (
        <View>
          <ListHeader />
          <View style={styles.center}>
            <Ionicons name="wifi-outline" size={48} color={COLORS.danger} />
            <Text style={[styles.errorText, { color: COLORS.danger }]}>{moviesError}</Text>
          </View>
        </View>
      ) : (
        <FlatList
          data={filteredMovies}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderMovie}
          ListHeaderComponent={<ListHeader />}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primary} />}
          ListEmptyComponent={
            <View style={styles.center}>
              <Ionicons name="search" size={40} color={theme.subText} />
              <Text style={[styles.emptyText, { color: theme.subText }]}>No movies found</Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: { padding: 16, paddingBottom: 100 },
  sectionTitle: { fontSize: 18, fontWeight: "800", marginTop: 8, marginBottom: 8 },
  center: { alignItems: "center", paddingVertical: 32 },
  loadingText: { marginTop: 8, fontSize: 14 },
  errorText: { marginTop: 8, fontSize: 14, textAlign: "center" },
  emptyText: { fontSize: 16, marginTop: 8 },

  weatherCard: { marginBottom: 8 },
  weatherTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  cityName: { fontSize: 20, fontWeight: "800" },
  weatherCondition: { fontSize: 12, marginTop: 4, letterSpacing: 1 },
  weatherStats: { flexDirection: "row", justifyContent: "space-between" },
  wStat: { alignItems: "center" },
  wVal: { fontSize: 16, fontWeight: "700" },
  wLabel: { fontSize: 11, marginTop: 2 },

  searchBox: {
    flexDirection: "row", alignItems: "center",
    borderRadius: 12, borderWidth: 1.5,
    paddingHorizontal: 12, paddingVertical: 10,
    marginBottom: 8, gap: 8,
  },
  searchInput: { flex: 1, fontSize: 15 },

  movieCard: { flexDirection: "row", gap: 12 },
  poster: { width: 80, height: 120, borderRadius: 10 },
  posterPlaceholder: { backgroundColor: "#1E293B", alignItems: "center", justifyContent: "center" },
  movieInfo: { flex: 1 },
  movieTitle: { fontSize: 15, fontWeight: "700", marginBottom: 4 },
  ratingRow: { flexDirection: "row", alignItems: "center", gap: 4, marginBottom: 4 },
  rating: { fontSize: 13, fontWeight: "700" },
  movieDate: { fontSize: 12, marginBottom: 4 },
  movieDesc: { fontSize: 13, lineHeight: 18 },
});

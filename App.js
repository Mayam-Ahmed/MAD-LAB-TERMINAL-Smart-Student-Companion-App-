import React, { useState, useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { registerRootComponent } from "expo";

import { AuthProvider, useAuth } from "./src/hooks/useAuth";
import { ThemeProvider, useTheme } from "./src/hooks/useTheme";
import AppNavigator from "./src/navigation/AppNavigator";
import AuthNavigator from "./src/navigation/AuthNavigator";
import SplashScreen from "./src/screens/SplashScreen";

function RootNavigator() {
  const { user, loading } = useAuth();

  if (loading) return <SplashScreen />;
  return user ? <AppNavigator /> : <AuthNavigator />;
}

function InnerApp() {
  const { isDark } = useTheme();
  return (
    <NavigationContainer>
      <StatusBar style={isDark ? "light" : "dark"} />
      <RootNavigator />
    </NavigationContainer>
  );
}

function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  if (showSplash)
    return (
      <ThemeProvider>
        <SplashScreen />
      </ThemeProvider>
    );

  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AuthProvider>
          <InnerApp />
        </AuthProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

registerRootComponent(App);
export default App;

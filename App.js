// App.js — font loading + providers + root navigation
import React, { useState, useEffect } from "react";
import { View, ActivityIndicator } from "react-native";
import {
  useFonts,
  Tajawal_300Light, Tajawal_400Regular, Tajawal_500Medium,
  Tajawal_700Bold, Tajawal_800ExtraBold, Tajawal_900Black,
} from "@expo-google-fonts/tajawal";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import AsyncStorage from "@react-native-async-storage/async-storage";

import AuthScreen       from "./src/screens/AuthScreen";
import SduiScreen       from "./src/screens/SduiScreen";
import FullPlayerScreen from "./src/screens/FullPlayerScreen";
import MiniPlayerScreen from "./src/screens/MiniPlayerScreen";
import { colors } from "./src/theme/colors";

const SCREENS = { AUTH:"AUTH", SDUI:"SDUI", FULL_PLAYER:"FULL_PLAYER", MINI_PLAYER:"MINI_PLAYER" };

export default function App() {
  const [fontsLoaded] = useFonts({
    Tajawal_300Light, Tajawal_400Regular, Tajawal_500Medium,
    Tajawal_700Bold, Tajawal_800ExtraBold, Tajawal_900Black,
  });

  const [screen,         setScreen]         = useState(SCREENS.AUTH);
  const [screenParams,   setScreenParams]   = useState({});
  const [student,        setStudent]        = useState(null);
  const [checkingSession,setCheckingSession] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem("sarab_student_data");
        if (stored) { setStudent(JSON.parse(stored)); setScreen(SCREENS.SDUI); }
      } catch (_) {}
      finally { setCheckingSession(false); }
    })();
  }, []);

  const navigate = (screenName, params = {}) => { setScreenParams(params); setScreen(screenName); };

  const handleLogin = (studentData) => { setStudent(studentData); setScreen(SCREENS.SDUI); };

  if (!fontsLoaded || checkingSession) {
    return (
      <View style={{ flex:1, backgroundColor: colors.background, justifyContent:"center", alignItems:"center" }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  const renderScreen = () => {
    switch (screen) {
      case SCREENS.AUTH:        return <AuthScreen onLogin={handleLogin} />;
      case SCREENS.SDUI:        return <SduiScreen student={student} onNavigate={navigate} />;
      case SCREENS.FULL_PLAYER: return <FullPlayerScreen lesson_id={screenParams.lesson_id} onBack={() => navigate(SCREENS.SDUI)} />;
      case SCREENS.MINI_PLAYER: return <MiniPlayerScreen lesson_id={screenParams.lesson_id} onBack={() => navigate(SCREENS.SDUI)} />;
      default:                  return <AuthScreen onLogin={handleLogin} />;
    }
  };

  return (
    <SafeAreaProvider>
      <StatusBar style="light" backgroundColor={colors.background} />
      {renderScreen()}
    </SafeAreaProvider>
  );
}

// src/api/storageApi.js
// Persists student session locally using AsyncStorage.
// Auth screen uses this to skip login if session exists.

import AsyncStorage from "@react-native-async-storage/async-storage";

const SESSION_KEY = "sarab_student_session";

export async function saveSession(student) {
  await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(student));
}

export async function loadSession() {
  const raw = await AsyncStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  return JSON.parse(raw);
}

export async function clearSession() {
  await AsyncStorage.removeItem(SESSION_KEY);
}

import React, { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Alert, ActivityIndicator, KeyboardAvoidingView, Platform,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { loginStudent } from "../api/studentsApi";
import { colors, fonts, radius, spacing } from "../theme/colors";

export default function AuthScreen({ onLogin }) {
  const [phone, setPhone]       = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading]   = useState(false);

  const handleLogin = async () => {
    if (!phone.trim() || !password.trim()) {
      Alert.alert("تنبيه", "يرجى إدخال رقم الهاتف وكلمة المرور");
      return;
    }
    try {
      setLoading(true);
      const student = await loginStudent({ phone: phone.trim(), password });
      await AsyncStorage.setItem("sarab_student_id",   student.id);
      await AsyncStorage.setItem("sarab_student_data", JSON.stringify(student));
      onLogin(student);
    } catch (e) {
      Alert.alert("خطأ في الدخول", e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.inner}>
        {/* Brand */}
        <View style={styles.brand}>
          <View style={styles.logoWrap}>
            <Text style={styles.logoChar}>س</Text>
          </View>
          <Text style={styles.appName}>سراب</Text>
          <Text style={styles.tagline}>منصتك التعليمية</Text>
        </View>

        {/* Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>تسجيل الدخول</Text>

          <Text style={styles.label}>رقم الهاتف</Text>
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            placeholder="07xxxxxxxxx"
            placeholderTextColor={colors.mutedForeground}
            keyboardType="phone-pad"
            textAlign="right"
          />

          <Text style={styles.label}>كلمة المرور</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholder="••••••••"
            placeholderTextColor={colors.mutedForeground}
            secureTextEntry
            textAlign="right"
          />

          <TouchableOpacity
            style={[styles.btn, loading && styles.btnDisabled]}
            onPress={handleLogin}
            disabled={loading}
            activeOpacity={0.85}
          >
            {loading
              ? <ActivityIndicator color={colors.onPrimary} />
              : <Text style={styles.btnText}>دخول</Text>
            }
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  inner: { flex: 1, justifyContent: "center", paddingHorizontal: spacing.xxl, gap: spacing.xxl },
  brand:   { alignItems: "center", gap: spacing.sm },
  logoWrap: {
    width: 72, height: 72, borderRadius: radius.xxl,
    backgroundColor: colors.primaryContainer,
    justifyContent: "center", alignItems: "center",
    marginBottom: spacing.xs,
  },
  logoChar: { fontFamily: fonts.black, fontSize: 36, color: colors.primary },
  appName:  { fontFamily: fonts.black, fontSize: 32, color: colors.foreground },
  tagline:  { fontFamily: fonts.regular, fontSize: 15, color: colors.mutedForeground },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.xxl,
    padding: spacing.xxl,
    gap: spacing.sm,
  },
  cardTitle: { fontFamily: fonts.bold, fontSize: 18, color: colors.foreground, textAlign: "right", marginBottom: spacing.sm },
  label: { fontFamily: fonts.medium, fontSize: 13, color: colors.mutedForeground, textAlign: "right" },
  input: {
    backgroundColor: colors.secondary,
    borderRadius: radius.lg,
    padding: spacing.lg,
    fontFamily: fonts.regular,
    fontSize: 15,
    color: colors.foreground,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.xs,
  },
  btn: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    padding: spacing.lg,
    alignItems: "center",
    marginTop: spacing.sm,
  },
  btnDisabled: { opacity: 0.6 },
  btnText: { fontFamily: fonts.bold, fontSize: 16, color: colors.onPrimary },
});

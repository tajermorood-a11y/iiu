import React, { useState, useCallback, useEffect, useRef } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, Alert, StatusBar } from "react-native";
import { Video, ResizeMode } from "expo-av";
import { fetchLessonById } from "../api/lessonsApi";
import { colors, fonts, spacing, radius } from "../theme/colors";

export default function FullPlayerScreen({ lesson_id, onBack }) {
  const [lesson, setLesson]   = useState(null);
  const [loading, setLoading] = useState(true);
  const videoRef = useRef(null);

  const load = useCallback(async () => {
    try {
      const data = await fetchLessonById(lesson_id);
      setLesson(data);
    } catch (e) {
      Alert.alert("خطأ", e.message, [{ text: "رجوع", onPress: onBack }]);
    } finally {
      setLoading(false);
    }
  }, [lesson_id]);

  useEffect(() => { load(); }, [load]);

  if (loading || !lesson) return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color={colors.primary} />
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      <Video
        ref={videoRef}
        source={{ uri: lesson.stream_url }}
        style={styles.video}
        resizeMode={ResizeMode.CONTAIN}
        shouldPlay useNativeControls isLooping={false}
      />
      <View style={styles.topBar}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn} activeOpacity={0.8}>
          <Text style={styles.backText}>✕</Text>
        </TouchableOpacity>
        <View style={styles.titleBlock}>
          {lesson.is_live && (
            <View style={styles.livePill}>
              <View style={styles.liveDot} />
              <Text style={styles.liveText}>مباشر</Text>
            </View>
          )}
          <Text style={styles.title} numberOfLines={2}>{lesson.title}</Text>
          <Text style={styles.teacher}>{lesson.teacher_name}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.black },
  center: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: colors.black },
  video: { width: "100%", height: "100%" },
  topBar: {
    position: "absolute", top: 0, left: 0, right: 0,
    padding: spacing.xl, flexDirection: "row-reverse",
    alignItems: "flex-start", gap: spacing.md,
    backgroundColor: colors.scrim,
  },
  titleBlock: { flex: 1, alignItems: "flex-end", gap: 4 },
  title:   { fontFamily: fonts.bold, fontSize: 16, color: colors.white, textAlign: "right" },
  teacher: { fontFamily: fonts.regular, fontSize: 13, color: colors.white + "BB", textAlign: "right" },
  livePill: {
    flexDirection: "row-reverse", alignItems: "center", gap: 4,
    backgroundColor: colors.errorContainer,
    borderRadius: radius.full, paddingHorizontal: spacing.sm, paddingVertical: 3,
  },
  liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.destructive },
  liveText: { fontFamily: fonts.bold, fontSize: 11, color: colors.destructive },
  backBtn: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: colors.elevated,
    justifyContent: "center", alignItems: "center",
  },
  backText: { color: colors.foreground, fontSize: 15, fontFamily: fonts.bold },
});

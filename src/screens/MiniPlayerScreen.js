import React, { useState, useCallback, useEffect, useRef } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator, Alert } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Video, ResizeMode } from "expo-av";
import { fetchLessonById, fetchLessonsByCourse } from "../api/lessonsApi";
import LessonRow from "../components/LessonRow";
import { colors, fonts, spacing, radius } from "../theme/colors";

export default function MiniPlayerScreen({ lesson_id, onBack }) {
  const insets = useSafeAreaInsets();
  const [activeLesson, setActiveLesson] = useState(null);
  const [playlist,     setPlaylist]     = useState([]);
  const [loading,      setLoading]      = useState(true);
  const videoRef = useRef(null);

  const load = useCallback(async () => {
    try {
      const lesson   = await fetchLessonById(lesson_id);
      const siblings = await fetchLessonsByCourse(lesson.course_id);
      setActiveLesson(lesson);
      setPlaylist(siblings);
    } catch (e) {
      Alert.alert("خطأ", e.message, [{ text: "رجوع", onPress: onBack }]);
    } finally {
      setLoading(false);
    }
  }, [lesson_id]);

  useEffect(() => { load(); }, [load]);

  const switchLesson = async (lesson) => {
    setActiveLesson(lesson);
    if (videoRef.current) {
      await videoRef.current.loadAsync({ uri: lesson.stream_url }, {}, false);
      await videoRef.current.playAsync();
    }
  };

  if (loading || !activeLesson) return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color={colors.primary} />
    </View>
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Mini Player */}
      <View style={styles.playerWrap}>
        <Video
          ref={videoRef}
          source={{ uri: activeLesson.stream_url }}
          style={styles.video}
          resizeMode={ResizeMode.CONTAIN}
          shouldPlay useNativeControls isLooping={false}
        />
        <TouchableOpacity style={styles.backBtn} onPress={onBack} activeOpacity={0.8}>
          <Text style={styles.backText}>✕</Text>
        </TouchableOpacity>
      </View>

      {/* Info */}
      <View style={styles.infoBlock}>
        <Text style={styles.title} numberOfLines={2}>{activeLesson.title}</Text>
        <Text style={styles.meta}>{activeLesson.teacher_name} · {activeLesson.subject}</Text>
      </View>

      {/* Playlist Header */}
      <View style={styles.playlistHead}>
        <Text style={styles.playlistTitle}>محاضرات الكورس</Text>
        <Text style={styles.count}>{playlist.length} درس</Text>
      </View>

      <FlatList
        data={playlist}
        keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <LessonRow lesson={item} isActive={item.id === activeLesson.id} onPress={switchLesson} />
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  center: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: colors.background },
  playerWrap: { width: "100%", aspectRatio: 16/9, backgroundColor: colors.black, position: "relative" },
  video: { width: "100%", height: "100%" },
  backBtn: {
    position: "absolute", top: spacing.sm, right: spacing.sm,
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: colors.elevated,
    justifyContent: "center", alignItems: "center",
  },
  backText: { color: colors.foreground, fontSize: 13, fontFamily: fonts.bold },
  infoBlock: { padding: spacing.lg, borderBottomWidth: 1, borderBottomColor: colors.border },
  title: { fontFamily: fonts.bold, fontSize: 16, color: colors.foreground, textAlign: "right" },
  meta:  { fontFamily: fonts.regular, fontSize: 13, color: colors.mutedForeground, textAlign: "right", marginTop: 4 },
  playlistHead: {
    flexDirection: "row-reverse", justifyContent: "space-between",
    alignItems: "center", paddingHorizontal: spacing.lg, paddingVertical: spacing.md,
  },
  playlistTitle: { fontFamily: fonts.bold, fontSize: 15, color: colors.foreground },
  count:         { fontFamily: fonts.regular, fontSize: 13, color: colors.mutedForeground },
  list: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xxl },
});

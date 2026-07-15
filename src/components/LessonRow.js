import React from "react";
import { TouchableOpacity, Text, View, StyleSheet } from "react-native";
import { colors, fonts, radius, spacing } from "../theme/colors";

export default function LessonRow({ lesson, isActive, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.row, isActive && styles.activeRow]}
      onPress={() => onPress(lesson)} activeOpacity={0.8}
    >
      <View style={[styles.bar, isActive && styles.activeBar]} />
      <View style={styles.info}>
        <Text style={[styles.title, isActive && styles.activeTitle]} numberOfLines={2}>
          {lesson.title}
        </Text>
        <Text style={styles.teacher}>{lesson.teacher_name}</Text>
      </View>
      {lesson.is_live && (
        <View style={styles.liveBadge}>
          <Text style={styles.liveText}>مباشر</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row-reverse", alignItems: "center",
    padding: spacing.md, borderRadius: radius.lg,
    marginBottom: spacing.xs, gap: spacing.sm,
  },
  activeRow: { backgroundColor: colors.primaryContainer + "55" },
  bar: { width: 3, height: 44, borderRadius: 2, backgroundColor: colors.border },
  activeBar: { backgroundColor: colors.primary },
  info: { flex: 1, alignItems: "flex-end" },
  title: { fontFamily: fonts.medium, fontSize: 14, color: colors.foreground, textAlign: "right" },
  activeTitle: { color: colors.primary },
  teacher: { fontFamily: fonts.regular, fontSize: 12, color: colors.mutedForeground, textAlign: "right", marginTop: 2 },
  liveBadge: {
    backgroundColor: colors.errorContainer,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm, paddingVertical: 3,
  },
  liveText: { fontFamily: fonts.bold, fontSize: 10, color: colors.destructive },
});

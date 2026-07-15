import React from "react";
import { TouchableOpacity, Text, View, StyleSheet } from "react-native";
import { colors, fonts, radius, spacing, elevation } from "../theme/colors";

export default function SubjectCard({ item, onPress }) {
  const { subject, icon, color } = item.payload;
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(item)} activeOpacity={0.82}>
      <View style={[styles.iconWrap, { backgroundColor: color + "22" }]}>
        <Text style={styles.icon}>{icon}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.subject}>{subject}</Text>
        <Text style={styles.hint}>اضغط للمشاهدة</Text>
      </View>
      <View style={[styles.dot, { backgroundColor: color }]} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.tertiary,
    borderRadius: radius.xxl,
    padding: spacing.lg,
    marginBottom: spacing.sm,
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: spacing.md,
  },
  iconWrap: {
    width: 48, height: 48, borderRadius: radius.lg,
    justifyContent: "center", alignItems: "center",
  },
  icon: { fontSize: 22 },
  info: { flex: 1, alignItems: "flex-end" },
  subject: { fontFamily: fonts.bold, fontSize: 15, color: colors.foreground, textAlign: "right" },
  hint:    { fontFamily: fonts.regular, fontSize: 12, color: colors.mutedForeground, textAlign: "right", marginTop: 2 },
  dot:     { width: 8, height: 8, borderRadius: 4 },
});

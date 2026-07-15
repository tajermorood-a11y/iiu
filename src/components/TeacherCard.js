import React from "react";
import { TouchableOpacity, Text, View, StyleSheet } from "react-native";
import { colors, fonts, radius, spacing } from "../theme/colors";

export default function TeacherCard({ item, onPress }) {
  const { teacher_name, subject } = item.payload;
  const initials = teacher_name?.split(" ").slice(1, 3).map(w => w[0]).join("") || "أ";
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(item)} activeOpacity={0.82}>
      <View style={styles.row}>
        <View style={styles.info}>
          <Text style={styles.name}>{teacher_name}</Text>
          <Text style={styles.subject}>{subject}</Text>
        </View>
        <View style={styles.avatar}>
          <Text style={styles.initials}>{initials}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.accentContainer,
    borderRadius: radius.xxl,
    padding: spacing.lg,
    marginBottom: spacing.sm,
  },
  row: { flexDirection: "row-reverse", alignItems: "center", gap: spacing.md },
  avatar: {
    width: 52, height: 52, borderRadius: 26,
    backgroundColor: colors.primaryContainer,
    justifyContent: "center", alignItems: "center",
  },
  initials: { fontFamily: fonts.bold, fontSize: 17, color: colors.primary },
  info: { flex: 1, alignItems: "flex-end" },
  name:    { fontFamily: fonts.bold, fontSize: 15, color: colors.foreground, textAlign: "right" },
  subject: { fontFamily: fonts.regular, fontSize: 13, color: colors.mutedForeground, textAlign: "right", marginTop: 2 },
});

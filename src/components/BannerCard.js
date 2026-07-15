import React from "react";
import { TouchableOpacity, Text, View, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { colors, fonts, radius, spacing } from "../theme/colors";

export default function BannerCard({ item, onPress }) {
  const { title } = item.payload;
  return (
    <TouchableOpacity style={styles.wrap} onPress={() => onPress(item)} activeOpacity={0.85}>
      <LinearGradient
        colors={[colors.primaryContainer, "#1A1033"]}
        start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.sub}>شاهد الآن ←</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrap: { borderRadius: radius.xxl, overflow: "hidden", marginBottom: spacing.sm, height: 96 },
  gradient: { flex: 1, padding: spacing.xl, justifyContent: "center", alignItems: "flex-end" },
  title: { fontFamily: fonts.extraBold, fontSize: 17, color: colors.white, textAlign: "right" },
  sub:   { fontFamily: fonts.medium, fontSize: 13, color: colors.primary, textAlign: "right", marginTop: 4 },
});

// src/components/SectionHeader.js

import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors, fonts, spacing } from "../theme/colors";

export default function SectionHeader({ payload }) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.accent} />
      <Text style={styles.title}>{payload?.title ?? ""}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: "row-reverse",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
    gap: spacing.sm,
  },
  accent: {
    width: 4,
    height: 20,
    borderRadius: 2,
    backgroundColor: colors.primary,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: 17,
    color: colors.foreground,
    textAlign: "right",
  },
});

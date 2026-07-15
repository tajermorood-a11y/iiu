import React, { useEffect, useRef } from "react";
import { TouchableOpacity, Text, View, StyleSheet, Animated } from "react-native";
import { colors, fonts, radius, spacing } from "../theme/colors";

export default function LiveBanner({ item, onPress }) {
  const { label } = item.payload;
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 0.3, duration: 800, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1,   duration: 800, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  return (
    <TouchableOpacity style={styles.banner} onPress={() => onPress(item)} activeOpacity={0.85}>
      <View style={styles.row}>
        <Animated.View style={[styles.dot, { opacity: pulse }]} />
        <Text style={styles.label}>{label}</Text>
        <View style={styles.pill}><Text style={styles.pillText}>ادخل الآن</Text></View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: colors.errorContainer,
    borderRadius: radius.xxl,
    padding: spacing.lg,
    marginBottom: spacing.sm,
  },
  row: { flexDirection: "row-reverse", alignItems: "center", gap: spacing.sm },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.destructive },
  label: { fontFamily: fonts.bold, fontSize: 14, color: colors.destructive, flex: 1, textAlign: "right" },
  pill: {
    backgroundColor: colors.destructive + "33",
    borderRadius: radius.full,
    paddingHorizontal: spacing.md, paddingVertical: 4,
  },
  pillText: { fontFamily: fonts.bold, fontSize: 11, color: colors.destructive },
});

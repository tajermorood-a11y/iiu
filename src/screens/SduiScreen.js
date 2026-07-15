import React, { useState, useCallback, useEffect } from "react";
import { View, Text, FlatList, StyleSheet, ActivityIndicator, Alert, RefreshControl } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { fetchSduiLayout } from "../api/sduiApi";
import SubjectCard  from "../components/SubjectCard";
import LiveBanner   from "../components/LiveBanner";
import BannerCard   from "../components/BannerCard";
import TeacherCard  from "../components/TeacherCard";
import { colors, fonts, spacing } from "../theme/colors";

const ACTIONS = {
  FULL: "NAVIGATE_TO_FULL_PLAYER",
  MINI: "NAVIGATE_TO_MINI_PLAYER",
};

export default function SduiScreen({ student, onNavigate }) {
  const insets = useSafeAreaInsets();
  const [layout,     setLayout]     = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) setRefreshing(true);
      const data = await fetchSduiLayout();
      setLayout(data);
    } catch (e) {
      Alert.alert("خطأ", "تعذّر تحميل الواجهة. حاول مجدداً.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const handlePress = (item) => {
    if (item.action === ACTIONS.FULL) onNavigate("FULL_PLAYER", { lesson_id: item.lesson_id });
    else if (item.action === ACTIONS.MINI) onNavigate("MINI_PLAYER", { lesson_id: item.lesson_id });
  };

  const buildItems = () => {
    const items = [{ key: "header", type: "header" }];
    layout.forEach(item => items.push({ key: item.id, type: item.component, data: item }));
    return items;
  };

  const renderItem = ({ item }) => {
    switch (item.type) {
      case "header":
        return (
          <View style={styles.headerBlock}>
            <Text style={styles.greeting}>أهلاً، {student?.full_name?.split(" ")[0]} 👋</Text>
            <Text style={styles.sub}>ماذا تريد أن تتعلم اليوم؟</Text>
          </View>
        );
      case "LIVE_BANNER":   return <LiveBanner   item={item.data} onPress={handlePress} />;
      case "SUBJECT_CARD":  return <SubjectCard  item={item.data} onPress={handlePress} />;
      case "BANNER":        return <BannerCard   item={item.data} onPress={handlePress} />;
      case "TEACHER_CARD":  return <TeacherCard  item={item.data} onPress={handlePress} />;
      default: return null;
    }
  };

  if (loading) return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color={colors.primary} />
    </View>
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <FlatList
        data={buildItems()}
        keyExtractor={i => i.key}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={() => load(true)} tintColor={colors.primary} />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  center: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: colors.background },
  list: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xxl },
  headerBlock: { paddingVertical: spacing.xl },
  greeting: { fontFamily: fonts.extraBold, fontSize: 26, color: colors.foreground, textAlign: "right" },
  sub:      { fontFamily: fonts.regular, fontSize: 14, color: colors.mutedForeground, textAlign: "right", marginTop: 4 },
});

import { Text, View, TouchableOpacity, Image, FlatList, RefreshControl, TextInput } from "react-native";
import { useState, useCallback, useMemo } from "react";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { newsArticles, type NewsArticle } from "@/lib/mock-data";

export default function HomeScreen() {
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = ["الكل", "سياسة", "اقتصاد", "رياضة", "ثقافة", "صحة"];

  const filteredArticles = useMemo(() => {
    return newsArticles.filter((article) => {
      const matchesSearch =
        article.title.includes(searchText) ||
        article.description.includes(searchText) ||
        article.category.includes(searchText);
      const matchesCategory =
        selectedCategory === null ||
        selectedCategory === "الكل" ||
        article.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchText, selectedCategory]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);

  const handleArticlePress = (article: NewsArticle) => {
    router.push({
      pathname: "/article/[id]" as any,
      params: { id: article.id, article: JSON.stringify(article) },
    });
  };

  const renderNewsItem = ({ item }: { item: NewsArticle }) => (
    <TouchableOpacity
      onPress={() => handleArticlePress(item)}
      className="mb-4 bg-surface rounded-lg overflow-hidden border border-border"
      activeOpacity={0.7}
    >
      <View className="flex-row">
        <Image
          source={{ uri: item.image }}
          className="w-24 h-24 bg-muted"
          resizeMode="cover"
        />
        <View className="flex-1 p-3 justify-between">
          <View>
            <View className="flex-row items-center gap-2 mb-1">
              <Text className="text-xs text-primary font-semibold">
                {item.category}
              </Text>
              {item.isUrgent && (
                <View className="bg-error px-2 py-0.5 rounded">
                  <Text className="text-xs text-white font-bold">عاجل</Text>
                </View>
              )}
            </View>
            <Text className="text-sm font-bold text-foreground line-clamp-2">
              {item.title}
            </Text>
          </View>
          <View className="flex-row justify-between items-center">
            <Text className="text-xs text-muted">{item.date}</Text>
            <View className="flex-row items-center gap-1">
              <Text className="text-xs text-warning">★</Text>
              <Text className="text-xs text-muted">{item.rating}</Text>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScreenContainer className="bg-background">
      <View className="px-4 py-4 border-b border-border bg-surface">
        <Text className="text-2xl font-bold text-primary">Al-Sharq</Text>
        <Text className="text-xs text-muted mt-1">Digital - International</Text>
      </View>

      <FlatList
        data={filteredArticles}
        renderItem={renderNewsItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        scrollEnabled={true}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListHeaderComponent={
          <View className="gap-4 mb-4">
            <TextInput
              placeholder="ابحث عن الأخبار..."
              placeholderTextColor="#999"
              value={searchText}
              onChangeText={setSearchText}
              className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground"
            />
            <View className="gap-2">
              <Text className="text-xs font-semibold text-muted">التصنيفات</Text>
              <FlatList
                data={categories}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    onPress={() =>
                      setSelectedCategory(
                        selectedCategory === item ? null : item
                      )
                    }
                    className={`px-3 py-2 rounded-full ${
                      selectedCategory === item
                        ? "bg-primary"
                        : "bg-surface border border-border"
                    }`}
                  >
                    <Text
                      className={`text-xs font-semibold ${
                        selectedCategory === item
                          ? "text-white"
                          : "text-foreground"
                      }`}
                    >
                      {item}
                    </Text>
                  </TouchableOpacity>
                )}
                keyExtractor={(item) => item}
                horizontal
                scrollEnabled={true}
                contentContainerStyle={{ gap: 8 }}
              />
            </View>
          </View>
        }
        ListEmptyComponent={
          <View className="items-center justify-center py-8">
            <Text className="text-muted">لا توجد أخبار متطابقة</Text>
          </View>
        }
      />
    </ScreenContainer>
  );
}

import { Text, View, ScrollView, TouchableOpacity, Image, FlatList, TextInput } from "react-native";
import { useState } from "react";
import { useLocalSearchParams } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { type NewsArticle } from "@/lib/mock-data";

export default function ArticleScreen() {
  const { id, article: articleJson } = useLocalSearchParams();
  const article: NewsArticle = articleJson ? JSON.parse(articleJson as string) : null;
  const [rating, setRating] = useState(article?.rating || 0);
  const [newComment, setNewComment] = useState("");
  const [comments, setComments] = useState(article?.comments || []);

  const handleAddComment = () => {
    if (newComment.trim()) {
      const comment = {
        id: (comments.length + 1).toString(),
        author: "أنت",
        text: newComment,
        date: new Date().toISOString().split("T")[0],
        likes: 0,
      };
      setComments([...comments, comment]);
      setNewComment("");
    }
  };

  const handleRating = (stars: number) => {
    setRating(stars);
  };

  const renderComment = ({ item }: { item: any }) => (
    <View className="bg-surface rounded-lg p-3 mb-3 border border-border">
      <View className="flex-row justify-between items-center mb-2">
        <Text className="font-semibold text-foreground">{item.author}</Text>
        <Text className="text-xs text-muted">{item.date}</Text>
      </View>
      <Text className="text-sm text-foreground mb-2">{item.text}</Text>
      <View className="flex-row items-center">
        <TouchableOpacity className="flex-row items-center gap-1">
          <Text className="text-lg">👍</Text>
          <Text className="text-xs text-muted">{item.likes}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (!article) {
    return (
      <ScreenContainer className="p-4">
        <Text className="text-center text-muted">لم يتم العثور على المقالة</Text>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer className="bg-background">
      <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
        <Image
          source={{ uri: article.image }}
          className="w-full h-64 bg-muted"
          resizeMode="cover"
        />

        <View className="p-4 gap-4">
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center gap-2">
              <Text className="text-xs bg-primary text-white px-2 py-1 rounded">
                {article.category}
              </Text>
              {article.isUrgent && (
                <Text className="text-xs bg-error text-white px-2 py-1 rounded font-bold">
                  عاجل
                </Text>
              )}
            </View>
            <Text className="text-xs text-muted">{article.date}</Text>
          </View>

          <Text className="text-2xl font-bold text-foreground">
            {article.title}
          </Text>

          <View className="flex-row items-center justify-between bg-surface rounded-lg p-3 border border-border">
            <View className="flex-row items-center gap-1">
              <Text className="text-lg">👍</Text>
              <Text className="text-sm text-foreground">{article.likes}</Text>
            </View>
            <View className="flex-row items-center gap-1">
              <Text className="text-lg">💬</Text>
              <Text className="text-sm text-foreground">{comments.length}</Text>
            </View>
            <View className="flex-row items-center gap-1">
              <Text className="text-lg">⭐</Text>
              <Text className="text-sm text-foreground">{rating.toFixed(1)}</Text>
            </View>
          </View>

          <View className="gap-2">
            <Text className="text-sm font-semibold text-foreground">التقييم</Text>
            <View className="flex-row gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <TouchableOpacity
                  key={star}
                  onPress={() => handleRating(star)}
                  className="p-2"
                >
                  <Text className="text-2xl">{star <= rating ? "⭐" : "☆"}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View className="gap-2">
            <Text className="text-base font-semibold text-foreground">المحتوى</Text>
            <Text className="text-sm text-foreground leading-relaxed">
              {article.content}
            </Text>
          </View>

          <View className="gap-2">
            <Text className="text-base font-semibold text-foreground">
              التعليقات ({comments.length})
            </Text>

            <View className="bg-surface rounded-lg p-3 border border-border gap-2">
              <TextInput
                placeholder="أضف تعليقاً..."
                placeholderTextColor="#999"
                value={newComment}
                onChangeText={setNewComment}
                multiline
                numberOfLines={3}
                className="bg-background border border-border rounded-lg px-3 py-2 text-foreground"
              />
              <TouchableOpacity
                onPress={handleAddComment}
                className="bg-primary rounded-lg py-2"
              >
                <Text className="text-white font-semibold text-center">إضافة تعليق</Text>
              </TouchableOpacity>
            </View>

            <FlatList
              data={comments}
              renderItem={renderComment}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
            />
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

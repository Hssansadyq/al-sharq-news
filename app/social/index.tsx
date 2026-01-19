import { Text, View, FlatList, TouchableOpacity, Linking } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { socialLinks } from "@/lib/mock-data";

export default function SocialScreen() {
  const handlePress = (url: string) => {
    Linking.openURL(url).catch(() => {});
  };

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      onPress={() => handlePress(item.url)}
      className="bg-surface rounded-lg p-4 mb-3 border border-border"
    >
      <Text className="text-lg font-bold text-primary">{item.platform}</Text>
      <Text className="text-sm text-muted mt-1">{item.name}</Text>
      {item.followers && <Text className="text-xs text-muted mt-2">{item.followers} followers</Text>}
    </TouchableOpacity>
  );

  return (
    <ScreenContainer className="p-4">
      <Text className="text-2xl font-bold text-primary mb-4">Follow Us</Text>
      <FlatList
        data={socialLinks}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        scrollEnabled={true}
      />
    </ScreenContainer>
  );
}

import { Text, View, FlatList, Image, TouchableOpacity } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { galleryImages } from "@/lib/mock-data";

export default function GalleryScreen() {
  const renderImage = ({ item }: { item: any }) => (
    <TouchableOpacity className="flex-1 m-1 bg-surface rounded-lg overflow-hidden">
      <Image source={{ uri: item.image }} className="w-full h-32" resizeMode="cover" />
    </TouchableOpacity>
  );

  return (
    <ScreenContainer className="p-4">
      <Text className="text-2xl font-bold text-primary mb-4">Gallery</Text>
      <FlatList
        data={galleryImages}
        renderItem={renderImage}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={{ gap: 8 }}
      />
    </ScreenContainer>
  );
}

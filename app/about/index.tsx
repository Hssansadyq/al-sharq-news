import { Text, View, ScrollView, TouchableOpacity, Linking } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { aboutInfo } from "@/lib/mock-data";

export default function AboutScreen() {
  const handleCall = () => {
    Linking.openURL(`tel:${aboutInfo.phone}`).catch(() => {});
  };

  const handleEmail = () => {
    Linking.openURL(`mailto:${aboutInfo.email}`).catch(() => {});
  };

  return (
    <ScreenContainer className="p-4">
      <ScrollView>
        <View className="gap-4">
          <Text className="text-3xl font-bold text-primary">{aboutInfo.name}</Text>
          <Text className="text-base text-muted leading-relaxed">{aboutInfo.description_long}</Text>
          
          <View className="bg-surface rounded-lg p-4 gap-3 border border-border">
            <Text className="text-lg font-bold text-foreground">Contact Info</Text>
            <View>
              <Text className="text-xs text-muted">Location</Text>
              <Text className="text-sm text-foreground">{aboutInfo.location}</Text>
            </View>
            <TouchableOpacity onPress={handleCall} className="bg-primary rounded-lg p-3">
              <Text className="text-white font-semibold text-center">{aboutInfo.phone}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleEmail} className="bg-primary rounded-lg p-3">
              <Text className="text-white font-semibold text-center">{aboutInfo.email}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

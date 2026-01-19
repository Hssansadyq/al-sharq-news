import { useEffect } from "react";
import { Stack } from "expo-router";
import { ThemeProvider } from "@/lib/theme-provider";
import { setupNotificationHandler, registerForPushNotificationsAsync, sendLocalNotification } from "@/lib/notifications";
import { newsArticles } from "@/lib/mock-data";

export default function RootLayout() {
  useEffect(() => {
    setupNotificationHandler();
    registerForPushNotificationsAsync();

    const urgentArticles = newsArticles.filter((article) => article.isUrgent);
    if (urgentArticles.length > 0) {
      const article = urgentArticles[0];
      sendLocalNotification(
        "خبر عاجل! 🔴",
        article.title,
        { articleId: article.id }
      );
    }
  }, []);

  return (
    <ThemeProvider>
      <Stack>
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="article/[id]"
          options={{
            headerShown: false,
          }}
        />
      </Stack>
    </ThemeProvider>
  );
}

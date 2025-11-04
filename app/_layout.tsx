import React from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ConvexProvider, ConvexReactClient } from "convex/react";
import { ThemeContextProvider } from "@/context/ThemeContext";
import { GestureHandlerRootView } from "react-native-gesture-handler";

const client = new ConvexReactClient(process.env.EXPO_PUBLIC_CONVEX_URL!);

export const unstable_settings = { anchor: "(tabs)" };

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ConvexProvider client={client}>
        <ThemeContextProvider>
          <Stack>
            <Stack.Screen
              name="modal"
              options={{ presentation: "modal", title: "Modal" }}
            />
          </Stack>
          <StatusBar style="auto" />
        </ThemeContextProvider>
      </ConvexProvider>
    </GestureHandlerRootView>
  );
}

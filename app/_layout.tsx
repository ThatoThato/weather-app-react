import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Stack } from "expo-router";
import { WeatherContextProvider } from "@/providers/WeatherContextProvider";

export default function RootLayout() {
  return (
    <WeatherContextProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </WeatherContextProvider>
  );
}

const styles = StyleSheet.create({});

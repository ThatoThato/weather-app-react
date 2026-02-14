import { Tabs } from "expo-router";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import Ionicons from "@expo/vector-icons/Ionicons";
import { StatusBar } from "expo-status-bar";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import {
  CurrentWeather,
  ForecastItem,
  UrlPathParams,
} from "@/types/WeatherTypes";
import { useEffect } from "react";
import { WeatherApi } from "@/data/WeatherApis";
import { TouchableOpacity } from "react-native";
import { useWeather } from "@/providers/WeatherContextProvider";

export default function TabLayout() {
  const { refreshWeather } = useWeather();
  return (
    <>
      <StatusBar style="light" />
      <Tabs
        screenOptions={{
          headerTransparent: true,
          headerTintColor: "white",
          tabBarStyle: {
            backgroundColor: "black",
          },
          headerRight: () => (
            <TouchableOpacity onPress={refreshWeather}>
              <MaterialIcons name="my-location" size={24} color="white" />
            </TouchableOpacity>
          ),
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Current",
            tabBarIcon: () => (
              <MaterialCommunityIcons
                name="weather-pouring"
                size={24}
                color="white"
              />
            ),
          }}
        />
        <Tabs.Screen
          name="forecast"
          options={{
            title: "Forecast",
            tabBarIcon: () => (
              <Ionicons name="list-outline" size={24} color="white" />
            ),
          }}
        />
        <Tabs.Screen
          name="search"
          options={{
            title: "Search",
            tabBarIcon: () => (
              <Ionicons name="search-outline" size={24} color="white" />
            ),
          }}
        />
      </Tabs>
    </>
  );
}

import { View, Text, TouchableOpacity, ImageBackground } from "react-native";
import React from "react";
import { useRouter } from "expo-router";

export default function Welcome() {
  const router = useRouter();

  return (
    <ImageBackground
      source={{
        uri: "https://images.unsplash.com/photo-1502082553048-f009c37129b9",
      }}
      className="flex-1"
      resizeMode="cover"
    >
      {/* DARK OVERLAY */}
      <View className="flex-1 bg-black/60 px-6 justify-between py-20">

        {/* TOP TEXT */}
        <View>
          <Text className="text-white text-4xl font-bold">
            WeatherNow 🌤
          </Text>

          <Text className="text-gray-300 mt-3 text-base">
            Get real-time weather updates for any city in the world.
            Simple. Fast. Clean.
          </Text>
        </View>

        {/* CENTER CARD */}
        <View className="bg-black/40 p-6 rounded-2xl">
          <Text className="text-white text-lg font-semibold">
            🌍 Live Weather
          </Text>

          <Text className="text-gray-300 mt-2">
            Check temperature, humidity, wind speed and weather conditions instantly.
          </Text>
        </View>

        {/* BUTTON */}
        <TouchableOpacity
          onPress={() => router.push("/weatherSearch")}
          className="bg-[#00a884] py-4 rounded-xl"
        >
          <Text className="text-center text-white font-bold text-lg">
            Get Started
          </Text>
        </TouchableOpacity>

      </View>
    </ImageBackground>
  );
}
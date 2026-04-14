import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Image,
  ImageBackground,
  Alert,
} from "react-native";
import React, { useState } from "react";

export default function WeatherSearch() {
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [city, setCity] = useState("");
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city.trim()){
      Alert.alert("input the city or country ")
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city.trim()}&appid=28382ad1140b99c5fe5db69aeed1f180&units=metric`
      );

      const data = await res.json();

      if (data.cod !== 200) {
        setError(data.message);
        setWeather(null);
      } else {
        setWeather(data);
      }
    } catch (err) {
      setError("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <ImageBackground
      source={{
        uri: "https://images.unsplash.com/photo-1502082553048-f009c37129b9",
      }}
      className="flex-1"
      resizeMode="cover"
    >
      {/* DARK OVERLAY */}
      <View className="flex-1 bg-black/60 px-5 pt-16">

        {/* TITLE */}
        <Text className="text-white text-2xl font-bold mb-6">
          🌤 Weather App
        </Text>

        {/* INPUT */}
        <View className="flex-row mb-4">
          <TextInput
            placeholder="Search city..."
            placeholderTextColor="#94a3b8"
            value={city}
            onChangeText={setCity}
            className="flex-1 bg-[#1f2c33]/80 text-white px-4 py-3 rounded-l-xl"
          />

          <TouchableOpacity
            onPress={fetchWeather}
            className="bg-[#00a884] px-5 justify-center rounded-r-xl"
          >
            <Text className="text-white font-semibold">Go</Text>
          </TouchableOpacity>
        </View>

        {/* LOADING */}
        {loading && (
          <ActivityIndicator size="large" color="#00a884" />
        )}

        {/* ERROR */}
        {error ? (
          <Text className="text-red-400 mt-2">{error}</Text>
        ) : null}

        {/* RESULT CARD */}
        {weather && weather.main && (
          <View className="mt-6 bg-black/40 rounded-2xl p-6 items-center">

            {/* ICON */}
            <Image
              source={{
                uri: `https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`,
              }}
              className="w-28 h-28"
            />

            {/* CITY */}
            <Text className="text-white text-xl font-semibold">
              {weather.name}, {weather.sys.country}
            </Text>

            {/* TEMP */}
            <Text className="text-white text-5xl font-bold mt-2">
              {Math.round(weather.main.temp)}°C
            </Text>

            {/* DESCRIPTION */}
            <Text className="text-gray-200 text-lg mt-2 capitalize">
              {weather.weather[0].description}
            </Text>

          </View>
        )}

      </View>
    </ImageBackground>
  );
}
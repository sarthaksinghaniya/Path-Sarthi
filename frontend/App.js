import React from 'react';
import { SafeAreaView, Text } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import "nativewind/tailwind.css";

export default function App() {
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-white">
      <StatusBar style="auto" />
      <Text className="text-xl font-bold text-blue-600">
        Welcome to PathSarthi 🚀
      </Text>
    </SafeAreaView>
  );
}

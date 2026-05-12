
import React from 'react';
import { Text, View } from 'react-native';

export default function TabOneScreen() {
  return (
    <View  className="bg-blue-500 flex-1 items-center justify-center">
      <View className="bg-green-500 w-20 h-20 mb-4" >
        <Text className="bg-green-700">Texto Teste</Text>
        </View>
      <Text  className="text-blue-800 font-bold text-xl">Página 1</Text>
      <View className="bg-red-500" />
      {/* <EditScreenInfo path="app/(tabs)/index.tsx" /> */}

    </View>
  );
}
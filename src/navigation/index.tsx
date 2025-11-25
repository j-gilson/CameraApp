import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import CameraPreviewScreen from "../views/CameraPreviewScreen";
import PhotoListScreen from "../views/PhotoListScreen";
import PhotoDetailScreen from "../views/PhotoDetailScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Camera"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Camera" component={CameraPreviewScreen} />
        <Stack.Screen name="PhotoList" component={PhotoListScreen} />
        <Stack.Screen name="PhotoDetail" component={PhotoDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

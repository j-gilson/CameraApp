import React from "react";
import { CameraView } from "expo-camera";
import { Box, Text, Button, HStack, VStack } from "../ui/GluestackShim";
import { useCameraViewModelContext } from "../viewmodels/CameraViewModelContext";

export default function CameraPreviewScreen({ navigation }: any) {
  const vm = useCameraViewModelContext();

  if (!vm.permission) return <Box />;

  if (!vm.permission.granted) {
    return (
      <VStack style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Precisamos da permissão da câmera</Text>
        <Button onPress={vm.requestPermission}>Conceder permissão</Button>
      </VStack>
    );
  }

  if (!vm.locationPermission) {
    return (
      <VStack style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Precisamos da permissão de localização</Text>
        <Button onPress={vm.requestLocationPermission}>Conceder permissão</Button>
      </VStack>
    );
  }

  return (
    <Box style={{ flex: 1 }}>
      <CameraView ref={vm.cameraRef} style={{ flex: 1 }} facing={vm.facing} />

      <HStack
        style={{
          position: "absolute",
          bottom: 25,
          width: "100%",
          justifyContent: "space-evenly",
        }}
      >
        <Button onPress={vm.toggleFacing}>Flip</Button>
        <Button onPress={vm.capturePhoto}>Capturar</Button>
        <Button onPress={() => navigation.navigate("PhotoList")}>
          Lista
        </Button>
      </HStack>
    </Box>
  );
}

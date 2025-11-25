import React from "react";
import { FlatList } from "react-native";
import { Box, Text, Button, HStack, VStack, Image } from "../ui/GluestackShim";
import { useCameraViewModelContext } from "../viewmodels/CameraViewModelContext";

export default function PhotoListScreen({ navigation }: any) {
  const vm = useCameraViewModelContext();

  const photos = [...vm.photos].sort((a, b) => b.timestamp - a.timestamp);

  return (
    <Box style={{ flex: 1, padding: 16, backgroundColor: "#f5f5f5" }}>
      <HStack style={{ justifyContent: "space-between", marginTop: 50, marginBottom: 15 }}>
        <Text style={{ fontSize: 20, fontWeight: "bold" }}>Fotos Capturadas</Text>

        <Button onPress={() => navigation.navigate("Camera")}>
          Abrir Câmera
        </Button>
      </HStack>

      <FlatList
        data={photos}
        keyExtractor={(item) => `${item.timestamp}-${item.uri}`}
        renderItem={({ item }) => (
          <HStack
            style={{
              backgroundColor: "#fff",
              padding: 12,
              marginBottom: 10,
              borderRadius: 10,
              alignItems: "center",
            }}
          >
            <Image
              source={{ uri: item.uri }}
              style={{
                width: 64,
                height: 64,
                borderRadius: 8,
                marginRight: 12,
                backgroundColor: "#ddd",
              }}
            />

            <VStack style={{ flex: 1 }}>
              <Text style={{ fontWeight: "600" }}>Foto</Text>

              <Text style={{ fontSize: 12 }}>
                {item.latitude && item.longitude
                  ? `Lat: ${item.latitude.toFixed(6)} | Lon: ${item.longitude.toFixed(6)}`
                  : "Sem localização"}
              </Text>
            </VStack>

            <Button
              onPress={() =>
                navigation.navigate("PhotoDetail", { photo: item })
              }
            >
              Ver
            </Button>
          </HStack>
        )}
      />
    </Box>
  );
}

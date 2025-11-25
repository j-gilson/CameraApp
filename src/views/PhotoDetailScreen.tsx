import React from "react";
import { Box, Text, Button, Image, VStack } from "../ui/GluestackShim";
import { MyPhoto } from "../models/MyPhoto";

export default function PhotoDetailScreen({ route, navigation }: any) {
  const { photo }: { photo: MyPhoto } = route.params;

  return (
    <Box style={{ flex: 1, padding: 16, backgroundColor: "#fff" }}>
      <Image
        source={{ uri: photo.uri }}
        style={{
          width: "100%",
          height: 380,
          borderRadius: 10,
          marginBottom: 12,
        }}
      />

      <VStack style={{ marginBottom: 12 }}>
        <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 6 }}>
          Detalhes
        </Text>

        <Text>
          {photo.latitude && photo.longitude
            ? `Lat: ${photo.latitude.toFixed(6)} | Lon: ${photo.longitude.toFixed(6)}`
            : "Sem localização"}
        </Text>

        <Text style={{ marginTop: 4 }}>
          Data: {new Date(photo.timestamp).toLocaleString()}
        </Text>
      </VStack>

      <Button onPress={() => navigation.goBack()}>
        Voltar
      </Button>
    </Box>
  );
}

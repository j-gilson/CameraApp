import { useState, useEffect, useRef } from "react";
import * as Location from "expo-location";
import { CameraView, useCameraPermissions, CameraType } from "expo-camera";
import { MyPhoto } from "../models/MyPhoto";

export function useCameraViewModel() {
  const [facing, setFacing] = useState<CameraType>("back");
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);

  const [locationPermission, setLocationPermission] = useState(false);
  const [photos, setPhotos] = useState<MyPhoto[]>([]);
  const [loading, setLoading] = useState(false);

  async function requestLocationPermission() {
    const { status } = await Location.requestForegroundPermissionsAsync();
    setLocationPermission(status === "granted");
  }

  useEffect(() => {
    requestLocationPermission();
  }, []);

  const isCameraPermissionLoading = permission === null;

  function toggleFacing() {
    setFacing((current) => (current === "back" ? "front" : "back"));
  }

  async function capturePhoto() {
    if (!cameraRef.current) return;

    try {
      setLoading(true);

      const result = await cameraRef.current.takePictureAsync({ quality: 1 });
      if (!result?.uri) {
        setLoading(false);
        return;
      }

      let latitude: number | null = null;
      let longitude: number | null = null;

      if (locationPermission) {
        try {
          const loc = await Location.getCurrentPositionAsync({});
          latitude = loc.coords.latitude;
          longitude = loc.coords.longitude;
        } catch (err) {
          console.warn("Erro ao obter localização", err);
        }
      }

      const newPhoto: MyPhoto = {
        uri: result.uri,
        latitude,
        longitude,
        timestamp: Date.now(),
      };

      setPhotos((prev) => [newPhoto, ...prev]);
    } catch (err) {
      console.warn("Erro ao capturar foto:", err);
    } finally {
      setLoading(false);
    }
  }

  return {
    // states
    facing,
    permission,
    locationPermission,
    cameraRef,
    photos,
    loading,
    isCameraPermissionLoading,

    // actions
    requestPermission,
    toggleFacing,
    capturePhoto,
    requestLocationPermission,
  };
}

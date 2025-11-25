import React from "react";
import AppNavigation from "./src/navigation";
import { CameraViewModelProvider } from "./src/viewmodels/CameraViewModelContext";

export default function App() {
  return (
    <CameraViewModelProvider>
      <AppNavigation />
    </CameraViewModelProvider>
  );
}

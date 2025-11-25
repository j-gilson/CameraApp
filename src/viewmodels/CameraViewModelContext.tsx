import React, { createContext, useContext } from "react";
import { useCameraViewModel } from "./useCameraViewModel";

type CameraViewModel = ReturnType<typeof useCameraViewModel>;

const CameraViewModelContext = createContext<CameraViewModel | null>(null);

export function CameraViewModelProvider({ children }: { children: React.ReactNode }) {
  const vm = useCameraViewModel();

  return (
    <CameraViewModelContext.Provider value={vm}>
      {children}
    </CameraViewModelContext.Provider>
  );
}

export function useCameraViewModelContext() {
  const ctx = useContext(CameraViewModelContext);
  if (!ctx) {
    throw new Error("useCameraViewModelContext must be used within CameraViewModelProvider");
  }
  return ctx;
}

export default CameraViewModelContext;

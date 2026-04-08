import { DIContext } from "@/utils/DI/di";
import { useContext } from "react";

export const useDeps = () => {
  const context = useContext(DIContext);
  if(!context) {
    throw new Error("useDeps must be used within a DIProvider");
  }
  return context;
}
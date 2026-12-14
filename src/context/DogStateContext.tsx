"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

interface DogPosition {
  x: number;
  y: number;
}

let globalDogPos: DogPosition | null = null;

export function getGlobalDogPos(): DogPosition | null {
  return globalDogPos;
}

export function setGlobalDogPos(pos: DogPosition): void {
  globalDogPos = pos;
}

interface DogContextValue {
  isDogActive: boolean;
  isDogDocked: boolean;
  setIsDogActive: React.Dispatch<React.SetStateAction<boolean>>;
  setIsDogDocked: React.Dispatch<React.SetStateAction<boolean>>;
}

const DogContext = createContext<DogContextValue>({
  isDogActive: false,
  isDogDocked: false,
  setIsDogActive: () => {},
  setIsDogDocked: () => {},
});

export function DogStateProvider({ children }: { children: React.ReactNode }) {
  const [isDogActive, setActiveState] = useState(false);
  const [isDogDocked, setDockedState] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const storedActive = sessionStorage.getItem("portfolio_dog_active");
        const storedDocked = sessionStorage.getItem("portfolio_dog_docked");
        if (storedActive !== null) setActiveState(storedActive === "true");
        if (storedDocked !== null) setDockedState(storedDocked === "true");
      } catch {
        // Ignore storage errors
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const setIsDogActive: React.Dispatch<React.SetStateAction<boolean>> =
    useCallback((value) => {
      setActiveState((prev) => {
        const next = typeof value === "function" ? value(prev) : value;
        if (next) {
          setDockedState(false);
        }
        try {
          sessionStorage.setItem("portfolio_dog_active", next ? "true" : "false");
          if (next) {
            sessionStorage.setItem("portfolio_dog_docked", "false");
          }
        } catch {
          // Ignore storage errors
        }
        return next;
      });
    }, []);

  const setIsDogDocked: React.Dispatch<React.SetStateAction<boolean>> =
    useCallback((value) => {
      setDockedState((prev) => {
        const next = typeof value === "function" ? value(prev) : value;
        try {
          sessionStorage.setItem("portfolio_dog_docked", next ? "true" : "false");
        } catch {
          // Ignore storage errors
        }
        return next;
      });
    }, []);

  return (
    <DogContext.Provider
      value={{ isDogActive, isDogDocked, setIsDogActive, setIsDogDocked }}
    >
      {children}
    </DogContext.Provider>
  );
}

export function useDogState() {
  return useContext(DogContext);
}

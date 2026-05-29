import { create } from "zustand";

// zustand store (using this instead of context api)

type Zone = "command" | "lounge" | "garage";

type WorldState = {
    currentZone: Zone;
    setZone: (zone: Zone) => void;
};

export const useWorldStore = create<WorldState>((set) => ({
    currentZone: "command",
    setZone: (zone) => set({ currentZone: zone }),
}));
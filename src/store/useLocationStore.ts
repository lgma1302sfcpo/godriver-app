import * as Location from "expo-location";
import { create } from "zustand";

interface LocationState {
    coords: { latitude: number; longitude: number } | null;
    watchId: string | null;
    startTracking: () => Promise<void>;
    stopTracking: () => void;
}

export const useLocationStore = create<LocationState>((set) => ({
    coords: null,
    watchId: null,

    startTracking: async () => {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") return;

        const subscription = await Location.watchPositionAsync(
            {
                accuracy: Location.Accuracy.High,
                timeInterval: 5000,
                distanceInterval: 10,
            },
            (loc) => set({ coords: loc.coords })
        );

        set({ watchId: subscription });
    },

    stopTracking: () => {
        set((state) => {
            if (state.watchId) {
                // @ts-ignore
                state.watchId.remove();
            }
            return { watchId: null };
        });
    },
}));

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface AuthStore {
    accessToken: string | null;
    hasHydrated: boolean;
    isLoggedOut: boolean;
    setAccessToken: (accessToken: string | null) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthStore>()(
    persist(
        (set) => ({
            accessToken: null,
            hasHydrated: false,
            isLoggedOut: false,
            setAccessToken: (accessToken) =>
                set({ accessToken, isLoggedOut: false }),
            logout: () => set({ accessToken: null, isLoggedOut: true }),
        }),
        {
            name: "umcine-auth-store",
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({ accessToken: state.accessToken }),
            skipHydration: true,
            onRehydrateStorage: () => () => {
                useAuthStore.setState({ hasHydrated: true });
            },
        },
    ),
);

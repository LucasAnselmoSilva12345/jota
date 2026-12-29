import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface AuthState {
  token: string | null;
  /** IDs das notícias favoritas. */
  favorites: string[];
  /** `true` depois que o estado persistido foi lido no cliente. */
  hydrated: boolean;
  login: () => void;
  logout: () => void;
  toggleFavorite: (id: string) => void;
}

const FAKE_TOKEN = "fake-jwt-token";

/**
 * A hidratação é manual (`skipHydration`) para o primeiro render do cliente
 * ser idêntico ao HTML estático gerado no servidor. Veja `useAuthSync`.
 */
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      favorites: [],
      hydrated: false,
      login: () => set({ token: FAKE_TOKEN }),
      logout: () => set({ token: null, favorites: [] }),
      toggleFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.includes(id)
            ? state.favorites.filter((fav) => fav !== id)
            : [...state.favorites, id],
        })),
    }),
    {
      name: "jota-session",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: ({ token, favorites }) => ({ token, favorites }),
      onRehydrateStorage: () => () => useAuthStore.setState({ hydrated: true }),
    }
  )
);

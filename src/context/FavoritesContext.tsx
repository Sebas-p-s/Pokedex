import { createContext, useState } from "react";

// --- mismo shape que devuelve pokemonService ---
export interface PokemonItem {
  id: number;
  name: string;
  image: string;
  type: string;
}

interface FavoritesCtx {
  favorites: PokemonItem[];
  setFavorites: React.Dispatch<React.SetStateAction<PokemonItem[]>>;
  favCount: number;
  lastFavorite: PokemonItem | null;
}

export const FavoritesContext = createContext({} as FavoritesCtx);

export function FavoritesProvider({ children }: any) {
  const [favorites, setFavorites] = useState<PokemonItem[]>([]);

  const favCount = favorites.length;
  const lastFavorite = favorites.length > 0 ? favorites[favorites.length - 1] : null;

  return (
    <FavoritesContext.Provider value={{ favorites, setFavorites, favCount, lastFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

import { useState } from "react";
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import PokemonDetail from "./pages/PokemonDetail";
import Navbar from "./components/Navbar";
import type { PokemonItem } from "./context/FavoritesContext";
import "./App.css";

type Page = "home" | "favorites" | "detail";

function App() {
  const [page, setPage] = useState<Page>("home");
  const [selectedPokemon, setSelectedPokemon] = useState<PokemonItem | null>(null);

  const verDetalle = (pokemon: PokemonItem) => {
    setSelectedPokemon(pokemon);
    setPage("detail");
  };

  return (
    <>
      <Navbar
        onGoHome={() => setPage("home")}
        onGoFavorites={() => setPage("favorites")}
      />

      {page === "home" && <Home onVerDetalle={verDetalle} />}

      {page === "favorites" && <Favorites onVerDetalle={verDetalle} />}

      {page === "detail" && selectedPokemon && (
        <PokemonDetail
          pokemon={selectedPokemon}
          onVolver={() => setPage("home")}
        />
      )}
    </>
  );
}

export default App;

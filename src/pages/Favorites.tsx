import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";
import PokemonCard from "../components/PokemonCard";
import type { PokemonItem } from "../context/FavoritesContext";

interface Props {
  onVerDetalle: (pokemon: PokemonItem) => void;
}

function Favorites({ onVerDetalle }: Props) {
  const { favorites } = useContext(FavoritesContext);

  return (
    <div className="container mt-4">
      <h2>⭐ Favoritos</h2>

      {favorites.length === 0 ? (
        <p>No tienes Pokémon favoritos 😢</p>
      ) : (
        <div className="d-flex flex-wrap">
          {favorites.map((pokemon) => (
            <PokemonCard
              key={pokemon.name}
              id={pokemon.id}
              name={pokemon.name}
              image={pokemon.image}
              type={pokemon.type}
              onVerDetalle={onVerDetalle}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;

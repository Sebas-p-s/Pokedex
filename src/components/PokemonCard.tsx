import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";
import type { PokemonItem } from "../context/FavoritesContext";

interface pokInter {
  id: number;
  name: string;
  image: string;
  type: string;
  onVerDetalle: (pokemon: PokemonItem) => void;
}

function PokemonCard({ id, name, image, type, onVerDetalle }: pokInter) {
  const { favorites, setFavorites } = useContext(FavoritesContext);

  // ¿ya está en favoritos?
  const isFav = favorites.some((f) => f.name === name);

  const toggleFavorite = () => {
    if (isFav) {
      // quitar
      setFavorites((prev) => prev.filter((f) => f.name !== name));
    } else {
      // agregar objeto completo
      setFavorites((prev) => [...prev, { id, name, image, type }]);
    }
  };

  return (
    <div className="card m-2">
      <img src={image} className="card-img-top" alt={name} />

      <div className="card-body">
        <h3>{name}</h3>

        <p>Tipo: {type}</p>

        <div className="d-flex gap-2">
          <button
            onClick={toggleFavorite}
            className="btn btn-outline-danger"
          >
            {isFav ? "❤️" : "🤍"}
          </button>

          <button
            onClick={() => onVerDetalle({ id, name, image, type })}
            className="btn btn-outline-secondary btn-sm"
          >
            Ver detalle
          </button>
        </div>
      </div>
    </div>
  );
}

export default PokemonCard;

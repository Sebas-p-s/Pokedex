import { useEffect, useState, useContext } from "react";
import { getPokemonDetail } from "../services/pokemonService";
import { FavoritesContext } from "../context/FavoritesContext";
import type { PokemonItem } from "../context/FavoritesContext";

interface Props {
  pokemon: PokemonItem;
  onVolver: () => void;
}

function PokemonDetail({ pokemon, onVolver }: Props) {
  const [detail, setDetail] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { favorites, setFavorites } = useContext(FavoritesContext);

  const isFav = favorites.some((f) => f.name === pokemon.name);

  const toggleFavorite = () => {
    if (isFav) {
      setFavorites((prev) => prev.filter((f) => f.name !== pokemon.name));
    } else {
      setFavorites((prev) => [...prev, pokemon]);
    }
  };

  useEffect(() => {
    getPokemonDetail(pokemon.name).then((d) => {
      setDetail(d);
      setLoading(false);
    });
  }, [pokemon.name]);

  if (loading) return <h2 className="container mt-4">Cargando...</h2>;

  return (
    <div className="container mt-4">

      <button className="btn btn-secondary mb-3" onClick={onVolver}>
        ← Volver
      </button>

      <div className="row align-items-center">

        {/* Imagen */}
        <div className="col-md-4 text-center">
          <img
            src={detail.imageHD || detail.image}
            alt={detail.name}
            className="img-fluid"
            style={{ maxWidth: 220 }}
          />
        </div>

        {/* Info */}
        <div className="col-md-8">

          <div className="d-flex align-items-center gap-3 mb-2">
            <h2 className="mb-0">
              #{String(detail.id).padStart(3, "0")}{" "}
              {detail.name.charAt(0).toUpperCase() + detail.name.slice(1)}
            </h2>
            <button
              className="btn btn-outline-danger"
              onClick={toggleFavorite}
            >
              {isFav ? "❤️ En favoritos" : "🤍 Agregar"}
            </button>
          </div>

          {/* Tipos */}
          <div className="mb-3">
            {detail.types.map((t: string) => (
              <span key={t} className="badge bg-secondary me-1">{t}</span>
            ))}
          </div>

          {/* Altura / Peso */}
          <p><strong>Altura:</strong> {detail.height / 10} m &nbsp;|&nbsp; <strong>Peso:</strong> {detail.weight / 10} kg</p>

          {/* Habilidades */}
          <p>
            <strong>Habilidades:</strong>{" "}
            {detail.abilities.join(", ")}
          </p>

          {/* Stats */}
          <h5 className="mt-3">Estadísticas</h5>
          {detail.stats.map((s: { name: string; value: number }) => (
            <div key={s.name} className="mb-2">
              <div className="d-flex justify-content-between">
                <small>{s.name}</small>
                <small>{s.value}</small>
              </div>
              <div className="progress" style={{ height: 8 }}>
                <div
                  className="progress-bar bg-danger"
                  style={{ width: `${Math.min((s.value / 150) * 100, 100)}%` }}
                />
              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
}

export default PokemonDetail;

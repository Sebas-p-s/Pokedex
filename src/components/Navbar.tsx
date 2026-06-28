import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

interface NavbarProps {
  onGoHome: () => void;
  onGoFavorites: () => void;
}

function Navbar({ onGoHome, onGoFavorites }: NavbarProps) {
  const { favCount, lastFavorite } = useContext(FavoritesContext);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">

        <a className="navbar-brand" href="#" onClick={(e) => { e.preventDefault(); onGoHome(); }}>
          🎮 PokéDex
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menu">
          <ul className="navbar-nav ms-auto align-items-center gap-2">

            <li className="nav-item">
              <a className="nav-link active" href="#" onClick={(e) => { e.preventDefault(); onGoHome(); }}>
                Inicio
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#" onClick={(e) => { e.preventDefault(); onGoFavorites(); }}>
                ❤️ Favoritos
                {favCount > 0 && (
                  <span className="badge bg-danger ms-1">{favCount}</span>
                )}
              </a>
            </li>

            {/* Info del último favorito agregado */}
            {lastFavorite && (
              <li className="nav-item d-flex align-items-center gap-2 ms-3 border-start border-secondary ps-3">
                <img
                  src={lastFavorite.image}
                  alt={lastFavorite.name}
                  style={{ width: 36, height: 36, imageRendering: "pixelated" }}
                />
                <div style={{ lineHeight: 1.2 }}>
                  <div className="text-white" style={{ fontSize: 13, fontWeight: 600 }}>
                    {lastFavorite.name.charAt(0).toUpperCase() + lastFavorite.name.slice(1)}
                  </div>
                  <div className="text-secondary" style={{ fontSize: 11 }}>
                    Tipo: {lastFavorite.type}
                  </div>
                </div>
              </li>
            )}

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;

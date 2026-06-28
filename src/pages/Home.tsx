import { useEffect, useState } from "react";
import PokemonCard from "../components/PokemonCard";
import { getPokemons } from "../services/pokemonService";
import type { PokemonItem } from "../context/FavoritesContext";

interface Props {
  onVerDetalle: (pokemon: PokemonItem) => void;
}

function Home({ onVerDetalle }: Props) {

  const [pokemons, setPokemons] = useState<PokemonItem[]>([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    loadPokemon();

  }, []);

  const loadPokemon = async () => {

    const data = await getPokemons();

    setPokemons(data);

    setLoading(false);

  };

  if (loading) {
    return <h2>Cargando pokemons...</h2>;
  }

  return (

    <div className="container mt-4">

      <h1>🎮 Pokédex</h1>

      <div className="row">

        {pokemons.map((pokemon) => (

          <div className="col-md-3" key={pokemon.id}>

            <PokemonCard
              id={pokemon.id}
              name={pokemon.name}
              image={pokemon.image}
              type={pokemon.type}
              onVerDetalle={onVerDetalle}
            />

          </div>

        ))}

      </div>

    </div>

  );

}

export default Home;

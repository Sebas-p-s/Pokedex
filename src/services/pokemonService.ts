const API_URL = "https://pokeapi.co/api/v2";

// --- igual que el original ---
export const getPokemons = async () => {

  const response = await fetch(`${API_URL}/pokemon?limit=20`);

  const data = await response.json();

  const pokemonList = await Promise.all(

    data.results.map(async (jairo: any) => {

      const response = await fetch(jairo.url);

      const details = await response.json();

      return {
        id: details.id,
        name: details.name,
        image: details.sprites.front_default,
        type: details.types[0].type.name,
      };

    })

  );

  return pokemonList;
};

// --- nuevo: detalle completo para la página de detalle ---
export const getPokemonDetail = async (name: string) => {

  const response = await fetch(`${API_URL}/pokemon/${name}`);

  const details = await response.json();

  return {
    id: details.id,
    name: details.name,
    image: details.sprites.front_default,
    imageHD: details.sprites.other["official-artwork"].front_default,
    types: details.types.map((t: any) => t.type.name) as string[],
    height: details.height,
    weight: details.weight,
    stats: details.stats.map((s: any) => ({
      name: s.stat.name,
      value: s.base_stat,
    })),
    abilities: details.abilities.map((a: any) => a.ability.name) as string[],
  };
};

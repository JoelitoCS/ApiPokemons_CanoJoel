
export async function mapearPokemonsConPromiseAll(setPokemons,setTimePromiseAll,) {
  try {
    const start = Date.now();
    // Creamos un array de promesas fetch para los 12 pokemons
    const promises = [];
    for (let i = 1; i <= 12; i++) {
      promises.push(
        fetch(`https://pokeapi.co/api/v2/pokemon/${i}`).then((res) =>
          res.json(),
        ),
      );
    }

    // Esperamos a que todas las promesas se resuelvan en paralelo
    const pokemonsData = await Promise.all(promises);

    // Mapear los datos importantes de cada pokemon
    const pokemons = pokemonsData.map((poke) => ({
      nombre: poke.name,
      id: poke.id,
      imagen: poke.sprites.other["official-artwork"].front_default,
      tipo: poke.types[0].type.name,
      peso: poke.weight,
      altura: poke.height,
    }));

    // Guardamos los pokemons
    setPokemons(pokemons);
    const end = Date.now();
    setTimePromiseAll(end - start);
  } catch (error) {
    console.error("Error al cargar los pokemons:", error);
  }
}

export async function mapearPokemonsConAwait(setPokemons, setTimeAwait) {
  const start = Date.now();

  try {
    const p1 = await fetch("https://pokeapi.co/api/v2/pokemon/1").then((res) =>
      res.json(),
    );
    const p2 = await fetch("https://pokeapi.co/api/v2/pokemon/2").then((res) =>
      res.json(),
    );
    const p3 = await fetch("https://pokeapi.co/api/v2/pokemon/3").then((res) =>
      res.json(),
    );
    const p4 = await fetch("https://pokeapi.co/api/v2/pokemon/4").then((res) =>
      res.json(),
    );
    const p5 = await fetch("https://pokeapi.co/api/v2/pokemon/5").then((res) =>
      res.json(),
    );
    const p6 = await fetch("https://pokeapi.co/api/v2/pokemon/6").then((res) =>
      res.json(),
    );
    const p7 = await fetch("https://pokeapi.co/api/v2/pokemon/7").then((res) =>
      res.json(),
    );
    const p8 = await fetch("https://pokeapi.co/api/v2/pokemon/8").then((res) =>
      res.json(),
    );
    const p9 = await fetch("https://pokeapi.co/api/v2/pokemon/9").then((res) =>
      res.json(),
    );
    const p10 = await fetch("https://pokeapi.co/api/v2/pokemon/10").then(
      (res) => res.json(),
    );
    const p11 = await fetch("https://pokeapi.co/api/v2/pokemon/11").then(
      (res) => res.json(),
    );
    const p12 = await fetch("https://pokeapi.co/api/v2/pokemon/12").then(
      (res) => res.json(),
    );

    const pokemons = [p1, p2, p3, p4, p5, p6, p7, p8, p9, p10, p11, p12].map(
      (poke) => ({
        nombre: poke.name,
        id: poke.id,
        imagen: poke.sprites.other["official-artwork"].front_default,
        tipo: poke.types[0].type.name,
        peso: poke.weight,
        altura: poke.height,
      }),
    );

    setPokemons(pokemons);
    const end = Date.now();
    setTimeAwait(end - start);
  } catch (error) {
    console.error("Error al cargar los pokemons:", error);
  }
  const time = Date.now() - start;
  return time;
}

export function mapearPokemonsConThen(setPokemons, setTimeThen) {
  const start = Date.now();

  fetch("https://pokeapi.co/api/v2/pokemon/1")
    .then(res => res.json())
    .then(p1 =>
      fetch("https://pokeapi.co/api/v2/pokemon/2").then(res => res.json())
        .then(p2 =>
          fetch("https://pokeapi.co/api/v2/pokemon/3").then(res => res.json())
            .then(p3 =>
              fetch("https://pokeapi.co/api/v2/pokemon/4").then(res => res.json())
                .then(p4 =>
                  fetch("https://pokeapi.co/api/v2/pokemon/5").then(res => res.json())
                    .then(p5 =>
                      fetch("https://pokeapi.co/api/v2/pokemon/6").then(res => res.json())
                        .then(p6 =>
                          fetch("https://pokeapi.co/api/v2/pokemon/7").then(res => res.json())
                            .then(p7 =>
                              fetch("https://pokeapi.co/api/v2/pokemon/8").then(res => res.json())
                                .then(p8 =>
                                  fetch("https://pokeapi.co/api/v2/pokemon/9").then(res => res.json())
                                    .then(p9 =>
                                      fetch("https://pokeapi.co/api/v2/pokemon/10").then(res => res.json())
                                        .then(p10 =>
                                          fetch("https://pokeapi.co/api/v2/pokemon/11").then(res => res.json())
                                            .then(p11 =>
                                              fetch("https://pokeapi.co/api/v2/pokemon/12").then(res => res.json())
                                                .then(p12 => {
                                                  const pokemons = [p1, p2, p3, p4, p5, p6, p7, p8, p9, p10, p11, p12].map(poke => ({
                                                    nombre: poke.name,
                                                    id: poke.id,
                                                    imagen: poke.sprites.other["official-artwork"].front_default,
                                                    tipo: poke.types[0].type.name,
                                                    peso: poke.weight,
                                                    altura: poke.height,
                                                  }));
                                                  setPokemons(pokemons);

                                                  const end = Date.now();
                                                  setTimeThen(end - start);
                                                })
                                            )
                                        )
                                    )
                                )
                            )
                        )
                    )
                )
            )
        )
    )
    .catch(error => console.error("Error al cargar los pokemons:", error));
}


import { State } from "./state.js";

export async function commandInspectPokemon(state: State, ...args: string[]): Promise<void> {
   const pokemonName = args.join();
   const pokemonDetails = await state.caughtPokemon[pokemonName];

   if (pokemonDetails) {
        console.log(`Name: ${pokemonDetails.name}
Height: ${pokemonDetails.height}
Weight: ${pokemonDetails.weight}
Stats: \n\t${pokemonDetails.stats.map(stat => `- ${stat.stat.name}: ${stat.base_stat}`).join("\n\t")}
Types: \n\t${pokemonDetails.types.map(type => `- ${type.type.name}`).join("\n\t")}`
        );
   } else {
    console.log(`No Pokemon named ${pokemonName} found in your Pokedex`);
   }
}


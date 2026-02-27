import { State } from "./state.js";

export async function commandShowPokedex(state: State): Promise<void> {
    const pokedex = await state.caughtPokemon;
    console.log("Your Pokedex: ");
    for (const key of Object.keys(pokedex)) {
        console.log(`- ${key}`)
    }
   
}
import { State } from "./state.js";

export async function commandExploreLocation(state: State, ...args: string[]): Promise<void> {
    const locationName = args.join();
    const locationInfo = await state.pokeAPI.fetchLocation(locationName);
    const pokemonEncounters = locationInfo.pokemon_encounters;

    console.log(`Exploring ${locationName}...`)
    console.log("Found Pokemon:")

    for (const pokemon of pokemonEncounters) {
        console.log(`- ${pokemon.pokemon.name}`)
    }
    
}
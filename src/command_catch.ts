import { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]): Promise<void> {
    const pokemonName = args.join();
    const pokemonInfo = await state.pokeAPI.fetchPokemon(pokemonName);
    const pokemonBaseExp = pokemonInfo.base_experience;

    const catch_threshold = 40
    const roll = Math.random() * pokemonBaseExp;
    const caught = roll <= catch_threshold;

    console.log(`Throwing a Pokeball at ${pokemonName}...`);

    if (caught) {
        console.log(`${pokemonName} was caught!`);
        state.caughtPokemon[pokemonName] = pokemonInfo;
        console.log(`${pokemonName} has been added to your pokedex. You can now inspect it! 
Tip: Use the 'inspect' command to inspect it.`)
    } else {
        console.log(`${pokemonName} escaped!`);
    }
    
    
}
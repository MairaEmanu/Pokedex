import { createInterface, type Interface } from "node:readline";
import { getCommands } from "./commands.js";
import { PokeAPI, Pokemon } from "./pokeapi.js";


export type CLICommand =  {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void>;
};


export type State = {
    rl: Interface;
    commands:  Record<string, CLICommand>;
    pokeAPI: PokeAPI;
    nextLocationsURL: string;
    prevLocationsURL: string;
    caughtPokemon: Record<string, Pokemon>;
}

export function initState (): State {
    return {
        rl: createInterface({
            input: process.stdin,
            output: process.stdout,
            prompt: "Pokedex > "
        }),
        commands: getCommands(),
        pokeAPI: new PokeAPI(5000),
        nextLocationsURL: "",
        prevLocationsURL: "",
        caughtPokemon: {},
      
    };
}
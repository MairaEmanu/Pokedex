import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMapBack, commandMapForward } from "./command_map.js";
import { commandExploreLocation } from "./command_explore.js";
import { CLICommand } from "./state.js";
import { commandCatch } from "./command_catch.js";
import { commandInspectPokemon } from "./command_inspect.js";
import { commandShowPokedex } from "./command_show_pokedex.js";


export function getCommands(): Record<string, CLICommand> {
    return {
        exit: {
            name: "exit",
            description: "Exits the pokedex",
            callback: commandExit,
           
        },
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },
        map: {
            name: "map",
            description: "Display a set of 20 locations of the pokedex",
            callback: commandMapForward,
        },
        mapb: {
            name: "mapb",
            description: "Displays the previous 20 locations of the pokedex",
            callback: commandMapBack,
        },
        explore: {
            name: "explore <location>",
            description: "Explores the given location for Pokemon",
            callback: commandExploreLocation,
        },
        catch: {
            name: "catch",
            description: "catch <Pokemon>",
            callback: commandCatch,
        },
        inspect: {
            name: "inspect",
            description: "See details of <Pokemon>",
            callback: commandInspectPokemon,
        },
        pokedex: {
            name: "pokedex",
            description: "Displays all Pokemon caught by you",
            callback: commandShowPokedex,
        },
    };
}


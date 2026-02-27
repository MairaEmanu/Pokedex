import { State } from "./state.js";

export async function commandHelp(state: State): Promise<void> {
   console.log();
   console.log("Welcome to the Pokedex!");
   console.log("Usage:");
   console.log();

   const commandlist = Object.values(state.commands);
   for (const command of commandlist) {
    console.log(`${command.name}: ${command.description}`);
   };
   console.log();

}
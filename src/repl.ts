
import { cleanInput } from "./filter_command.js";
import { State } from "./state.js";



export async function startREPL(state: State) {
    state.rl.prompt();

    state.rl.on('line', async (input) => {
        const words = cleanInput(input);
        if (words.length == 0) {
            state.rl.prompt();
            return;
        };

        const commandWord = words[0];
        const args = words.slice(1);
    
        const cmd = state.commands[commandWord];
    
        if (!cmd) {
            console.log(`Unknown command: "${commandWord}"`);
        state.rl.prompt();
        return;
        }

        try {
            await cmd.callback(state, ...args);
        } catch (error) {
            console.log((error as Error).message);
        }
        state.rl.prompt();
    });
}
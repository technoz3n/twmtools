import { Command } from "./commands/command.ts";
import { Collection } from "discord.js";
import { readdirSync } from "node:fs";
import path from "node:path";

// i dont understand this shit
export class CommandHandler {
    public commands = new Collection<string, Command>();
    async loadCommands(dirPath: string) {
        const entries = readdirSync(dirPath).filter((file) => file.endsWith(".ts"));
        for (const file of entries) {
            if (file === "command.ts") continue;
            const fullPath = path.join(dirPath, file);
            const { default: CommandClass } = await import(fullPath);

            if (!CommandClass) {
                console.warn(`commandHandler: no default export in ${file}`);
                continue;
            }

            const instance = new CommandClass();
            this.commands.set(instance.name.toLowerCase(), instance);
            console.log(`registering command: ${instance.name}`);
        }
    }

    getCommand(name: string) {
        return this.commands.get(name);
    }
}
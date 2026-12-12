import { Collection } from "discord.js";
import { Command } from "./commands/command.ts";
import "node:fs";
import { readdirSync } from "node:fs";
import path from "node:path";

export class CommandHandler {
    public commands = new Collection<string, Command>();
    async loadCommands(dirPath: string) {
        const entries = readdirSync(dirPath);
        for (const command of entries) {
            const result = path.join(dirPath, command);
            const { default: CommandClass } = await import(result)
            this.commands.set(CommandClass, new );
        }
    }

    getCommand(input: string) {
        return this.commands.get(input);
    }
}
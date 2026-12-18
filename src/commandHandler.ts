import { Command } from "./commands/command.ts";
import { Collection } from "discord.js";
import { readdirSync } from "node:fs";
import path from "node:path";

// i dont understand this shit
export class CommandHandler {
  public commands = new Collection<string, Command>();

  async loadCommands(dirPath: string) {
    for (const entry of readdirSync(dirPath, { withFileTypes: true })) {
      const fullPath = path.join(dirPath, entry.name);
      if (entry.isDirectory()) {
        await this.loadCommands(fullPath);
        continue;
      }
      if (!entry.name.endsWith(".ts") || entry.name === "command.ts") continue;

      const { default: CommandClass } = await import(fullPath);
      if (!CommandClass) {
        console.warn(`commandHandler: no default export in ${entry.name}`);
        continue;
      }
      const instance = new CommandClass();
      this.commands.set(instance.name.toLowerCase(), instance);
      for (const alias of instance.aliases)
        this.commands.set(alias.toLowerCase(), instance);
      console.log(`registering command: ${instance.name}`);
    }
  }

  getCommand(name: string) {
    return this.commands.get(name);
  }

  list() {
    return [...new Set(this.commands.values())];
  }
}

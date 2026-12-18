import { utimesSync } from "node:fs";
import path from "node:path";
import type { Message } from "discord.js";
import { Command } from "./command.ts";

export default class Restart extends Command {
    constructor() {
        super({
            name: "restart",
            description: "restarts the bot (owner only)",
            ownerOnly: true,
        });
    }

    async execute(message: Message) {
        await message.reply("restarting...");
        console.log("[DEBUG]: rebooting!");
        const entry = path.join(import.meta.dir, "..", "index.ts");
        const now = new Date();
        utimesSync(entry, now, now);
    }
}

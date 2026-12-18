import type { Message } from "discord.js";
import { Command } from "../command.ts";

export default class Roll extends Command {
    constructor() {
        super({ name: "roll", description: "rolls a die. usage: $roll [sides]", public: true });
    }

    async execute(message: Message, args: string[]) {
        const sides = args[0] ? Number(args[0]) : 6;
        if (!Number.isInteger(sides) || sides < 1) {
            await message.reply("i need at least 1 side to roll!");
            return;
        }
        await message.reply(`🎲 you rolled a ${Math.floor(Math.random() * sides) + 1}!`);
    }
}

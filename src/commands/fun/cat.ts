import type { Message } from "discord.js";
import { Command } from "../command.ts";

export default class Cat extends Command {
    constructor() {
        super({ name: "cat", description: "do not the cat", public: true });
    }
    async execute(message: Message) {
        await message.reply("Do **not** the cat :x:");
    }
}

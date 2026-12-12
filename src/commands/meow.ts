import { Message } from "discord.js";
import { Command } from "./command";

export default class MeowCommand extends Command {
    constructor() {
        super({ name: "meow", description: ":3" });
    }
    async execute(message: Message, args: string[]) {
        message.reply("mraow")
    }
}
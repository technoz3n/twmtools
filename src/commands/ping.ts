import { Message } from "discord.js";
import { Command } from "./command";

export default class PingCommand extends Command {
    constructor() {
        super({ name: "ping" });
    }
    async execute(message: Message, args: string[]) {
        message.reply("pong!")
    }
}
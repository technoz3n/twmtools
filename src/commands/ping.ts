import { Message } from "discord.js";
import { Command } from "./command";

export default class PingCommand extends Command {
    constructor() {
        super({ name: "ping", description: "returns bot response time in milliseconds" });
    }
    async execute(message: Message, args: string[]) {
        const startTime = Date.now();
        const pongMessage = await message.reply("🏓 pong!");
        const endTime = Date.now();
        let finalTime = endTime - startTime;
        await pongMessage.edit(`🏓 pong! (took **${finalTime} ms** to respond)`);
    }
}
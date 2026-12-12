import { Message } from "discord.js";
import { Command } from "./command";

export default class TimeCommand extends Command {
    constructor() {
        super({ name: "time" });
    }
    async execute(message: Message, args: string[]) {
        const currentTime = new Date();
        message.reply(`the current time where i am hosted is ${currentTime.toLocaleTimeString()}, and the date is ${currentTime.toLocaleDateString()}`);
    }
}
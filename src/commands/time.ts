import { Message } from "discord.js";
import { Command } from "./command";

export default class TimeCommand extends Command {
    constructor() {
        super({ name: "time", description: "returns the locales currentTime formatted" });
    }
    async execute(message: Message, args: string[]) {
        const currentTime = new Date();
        message.reply(`the current time where i am hosted is ${currentTime.toLocaleTimeString()}, and the date is ${currentTime.toLocaleDateString()}`);
    }
}
import { Message } from "discord.js";
import { Command } from "./command";

export default class EchoCommand extends Command {
    constructor() {
        super({ name: "echo", description: "copycat!" });
    }
    async execute(message: Message, args: string[]) {
        if (args.length > 0) { message.reply(`${args.join(" ")}`) }
        else message.reply("you didnt send anything, wtf am i supposed to echo!");
    }
}
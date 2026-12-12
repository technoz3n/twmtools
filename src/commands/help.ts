import { Message, EmbedBuilder } from "discord.js";
import { Command } from "./command";
import { handler } from "../index.ts";

export default class HelpCommand extends Command {
    constructor() {
        super({ name: "help", description: "its help" });
    }
    async execute(message: Message, args: string[]) {
        const registeredCommands = handler.commands.map(command => ({name: command.name,value: command.description || "no description", inline: false}));
        const helpEmbed = new EmbedBuilder().setColor('DarkPurple').setTitle("need help?").setDescription("heres a list of all registered commands").addFields(registeredCommands.slice(0, 25)).setTimestamp();
        await message.reply({
            embeds: [helpEmbed]
        });
    }
}

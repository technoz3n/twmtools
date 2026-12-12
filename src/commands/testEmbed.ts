import { Message, EmbedBuilder } from "discord.js";
import { Command } from "./command";

export default class TestEmbedCommand extends Command {
    constructor() {
        super({ name: "testEmbed", description: "tests error embed" });
    }
    async execute(message: Message, args: string[]) {
        const errorEmbed = new EmbedBuilder().setColor('DarkPurple').setTitle('error').setDescription(`fake error here`).setTimestamp();
        message.reply({
            content: "that shit doesnt exist, or the command exploded, and heres why!",
            embeds: [errorEmbed]
        });
    }
}
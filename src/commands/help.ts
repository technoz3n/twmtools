import { Message, EmbedBuilder } from "discord.js";
import { Command } from "./command";
import { handler } from "../index.ts";

export default class HelpCommand extends Command {
    constructor() {
        super({ name: "help", description: "its help", public: true });
    }
    async execute(message: Message, args: string[]) {
        const lines = handler
            .list()
            .sort((a, b) => a.name.localeCompare(b.name))
            .map((c) => `**$${c.name}** - ${c.description || "no description"}`);

        let description = "";
        for (const line of lines) {
            if (description.length + line.length + 1 > 4000) {
                description += "\n...and more";
                break;
            }
            description += line + "\n";
        }

        const helpEmbed = new EmbedBuilder()
            .setColor("DarkPurple")
            .setTitle("need help?")
            .setDescription(description || "no commands registered")
            .setTimestamp();
        await message.reply({ embeds: [helpEmbed] });
    }
}

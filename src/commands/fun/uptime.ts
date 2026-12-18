import { EmbedBuilder, type ChatInputCommandInteraction, type Client, type Message } from "discord.js";
import { Command } from "../command.ts";

function uptimeEmbed(client: Client) {
    const uptimeMs = client.uptime ?? 0;
    const total = Math.floor(uptimeMs / 1000);
    const days = Math.floor(total / 86400);
    const hours = Math.floor((total % 86400) / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const seconds = total % 60;
    const startedAt = Math.floor((Date.now() - uptimeMs) / 1000);

    return new EmbedBuilder()
        .setTitle("uptime")
        .setDescription(`i have been online and serving commands for **${days} days, ${hours} hours, ${minutes} minutes, and ${seconds} seconds.**`)
        .addFields({ name: "started", value: `<t:${startedAt}:F>` })
        .setColor("Blue");
}

export default class Uptime extends Command {
    constructor() {
        super({ name: "uptime", description: "displays how long the bot has been running", public: true, slash: {} });
    }

    async execute(message: Message) {
        await message.reply({ embeds: [uptimeEmbed(message.client)] });
    }

    override async executeSlash(interaction: ChatInputCommandInteraction) {
        await interaction.reply({ embeds: [uptimeEmbed(interaction.client)] });
    }
}

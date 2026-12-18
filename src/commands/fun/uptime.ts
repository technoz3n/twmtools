import { EmbedBuilder, type Message } from "discord.js";
import { Command } from "../command.ts";

export default class Uptime extends Command {
    constructor() {
        super({ name: "uptime", description: "displays how long the bot has been running", public: true });
    }

    async execute(message: Message) {
        const uptimeMs = message.client.uptime ?? 0;
        const total = Math.floor(uptimeMs / 1000);
        const days = Math.floor(total / 86400);
        const hours = Math.floor((total % 86400) / 3600);
        const minutes = Math.floor((total % 3600) / 60);
        const seconds = total % 60;
        const startedAt = Math.floor((Date.now() - uptimeMs) / 1000);

        const embed = new EmbedBuilder()
            .setTitle("uptime")
            .setDescription(
                `i have been online and serving commands for **${days} days, ${hours} hours, ${minutes} minutes, and ${seconds} seconds.**`,
            )
            .addFields({ name: "started", value: `<t:${startedAt}:F>` })
            .setColor("Blue");
        await message.reply({ embeds: [embed] });
    }
}
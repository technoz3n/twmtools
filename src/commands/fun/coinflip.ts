import { EmbedBuilder, type ChatInputCommandInteraction, type Message } from "discord.js";
import { Command } from "../command.ts";

function flipEmbed() {
    const result = Math.random() < 0.5 ? "heads!" : "tails!";
    return new EmbedBuilder().setTitle("🪙 coin flip result").setDescription(`the coin landed on **${result}**`).setColor("Gold");
}

export default class CoinFlip extends Command {
    constructor() {
        super({ name: "coinflip", aliases: ["flip", "coin"], description: "flips a coin", public: true, slash: {} });
    }

    async execute(message: Message) {
        await message.reply({ embeds: [flipEmbed()] });
    }

    override async executeSlash(interaction: ChatInputCommandInteraction) {
        await interaction.reply({ embeds: [flipEmbed()] });
    }
}

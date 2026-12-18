import { EmbedBuilder, type Message } from "discord.js";
import { Command } from "../command.ts";

export default class CoinFlip extends Command {
    constructor() {
        super({ name: "coinflip", aliases: ["flip", "coin"], description: "flips a coin", public: true });
    }

    async execute(message: Message) {
        const result = Math.random() < 0.5 ? "heads!" : "tails!";
        const embed = new EmbedBuilder()
            .setTitle("🪙 coin flip result")
            .setDescription(`the coin landed on **${result}**`)
            .setColor("Gold");
        await message.reply({ embeds: [embed] });
    }
}

import type { ChatInputCommandInteraction, Message } from "discord.js";
import { Command } from "../command.ts";

function seasonMessage(date: Date) {
    const month = date.getUTCMonth() + 1;
    if (month === 12 || month <= 2) return "❄️ ho ho ho!";
    if (month <= 5) return "🌸 birds chirping";
    if (month <= 8) return "☀️ go to the pool!";
    return "🍂 put on that jacket!";
}

export default class Season extends Command {
    constructor() {
        super({ name: "season", description: "tells you what season it is", public: true, slash: {} });
    }

    async execute(message: Message) {
        await message.reply(seasonMessage(message.createdAt));
    }

    override async executeSlash(interaction: ChatInputCommandInteraction) {
        await interaction.reply(seasonMessage(interaction.createdAt));
    }
}

import type { Message } from "discord.js";
import { Command } from "../command.ts";

export default class Season extends Command {
    constructor() {
        super({ name: "season", description: "tells you what season it is", public: true });
    }

    async execute(message: Message) {
        const month = message.createdAt.getUTCMonth() + 1;
        let msg: string;
        if (month === 12 || month <= 2) msg = "❄️ ho ho ho!";
        else if (month <= 5) msg = "🌸 birds chirping";
        else if (month <= 8) msg = "☀️ go to the pool!";
        else msg = "🍂 put on that jacket!";
        await message.reply(msg);
    }
}

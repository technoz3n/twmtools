import type { Message } from "discord.js";
import { Command } from "../command.ts";

export default class Ping extends Command {
    constructor() {
        super({ name: "ping", description: "shows the bot's latency", public: true });
    }

    async execute(message: Message) {
        const sent = await message.reply("pinging...");
        const roundTrip = sent.createdTimestamp - message.createdTimestamp;
        const ws = message.client.ws.ping;
        await sent.edit(`**🏓 pong!** \`${roundTrip}ms\`${ws >= 0 ? ` (websocket: \`${ws}ms\`)` : ""}`);
    }
}

import { PermissionFlagsBits, type Message } from "discord.js";
import { Command } from "../command.ts";
import { getGuildConfig } from "../../config.ts";
import { aiConfigured, askAi } from "../../lib/ai.ts";
import { deleteLater } from "../../lib/util.ts";

const cooldownMs = 5000;
const lastUsed = new Map<string, number>();

export default class Ai extends Command {
    constructor() {
        super({
            name: "ai",
            description: "ask the ai a question. usage: $ai <message>",
            public: true,
        });
    }

    async execute(message: Message, args: string[]) {
        if (!message.inGuild()) return;
        if (!aiConfigured) {
            await message.reply("ai is not available as it is not configured.");
            return;
        }

        const cfg = getGuildConfig(message.guildId);
        if (cfg.aiBanned.includes(message.author.id)) {
            const notice = await message.reply("you are banned from using ai.");
            deleteLater(5000, notice, message);
            return;
        }

        const text = args.join(" ").trim();
        if (!text) {
            await message.reply("provide a message.");
            return;
        }

        const now = Date.now();
        const last = lastUsed.get(message.author.id) ?? 0;
        if (now - last < cooldownMs) {
            await message.reply("yo slow down a little.");
            return;
        }
        lastUsed.set(message.author.id, now);

        const isAdmin = message.member?.permissions.has(PermissionFlagsBits.Administrator) ?? false;
        if ("sendTyping" in message.channel) await message.channel.sendTyping().catch(() => {});

        let reply = await askAi(text, isAdmin);
        if (reply.length > 2000) reply = reply.slice(0, 1997) + "...";

        const sent = await message.reply({ content: reply, allowedMentions: { parse: [] } });
        deleteLater(30_000, sent, message);
    }
}

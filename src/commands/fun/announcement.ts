import { PermissionFlagsBits, type Message } from "discord.js";
import { Command } from "../command.ts";
import { getGuildConfig, saveConfig } from "../../config.ts";

export default class Announcement extends Command {
    constructor() {
        super({
            name: "announcement",
            description: "posts the saved announcement. use `$announcement set <text>` to change it",
            permissions: PermissionFlagsBits.Administrator,
        });
    }

    async execute(message: Message, args: string[]) {
        if (!message.inGuild()) return;
        const cfg = getGuildConfig(message.guildId);

        if (args[0]?.toLowerCase() === "set") {
            const text = message.content.replace(/^\S+\s+set\s*/i, "").trim();
            if (!text) {
                await message.reply("usage: `$announcement set <text>` (multi-line works, use shift+enter)");
                return;
            }
            if (text.length > 2000) {
                await message.reply(`that's ${text.length} characters, discord's limit is 2000.`);
                return;
            }
            cfg.announcementText = text;
            await saveConfig();
            await message.reply("announcement saved. run `$announcement` to post it.");
            return;
        }

        if (!cfg.announcementText) {
            await message.reply("no announcement saved yet. use `$announcement set <text>` first.");
            return;
        }
      await message.channel.send({
        content: cfg.announcementText,
        allowedMentions: { parse: ["roles"] },
      });
    }
}

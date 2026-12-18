import { PermissionFlagsBits, type Message } from "discord.js";
import { Command } from "../command.ts";
import { sendLog } from "../../lib/log.ts";

export default class Unban extends Command {
    constructor() {
        super({
            name: "unban",
            description: "unbans a user by id or username. usage: $unban <id|username>",
            permissions: PermissionFlagsBits.BanMembers,
        });
    }

    async execute(message: Message, args: string[]) {
        if (!message.inGuild()) return;
        const query = args.join(" ").trim().toLowerCase();
        if (!query) {
            await message.reply("you need to specify a user to unban (username or id).");
            return;
        }

        const bans = await message.guild.bans.fetch();
        const entry = bans.find((b) => b.user.id === query || b.user.username.toLowerCase() === query || b.user.tag.toLowerCase() === query);
        if (!entry) {
            await message.reply("user is not banned or could not be found.");
            return;
        }

        await message.guild.bans.remove(entry.user, `unbanned by ${message.author.username}`);
        await message.reply(`unbanned **${entry.user.username}**.`);
        await sendLog(message.guild, {
            title: "user unbanned",
            description: `**user:** ${entry.user.username} (\`${entry.user.id}\`)\n**moderator:** ${message.author}`,
            color: 0x00ff99,
        });
    }
}

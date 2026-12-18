import { PermissionFlagsBits, type Message } from "discord.js";
import { Command } from "../command.ts";
import { sendLog } from "../../lib/log.ts";
import { hierarchyError, resolveMember } from "../../lib/members.ts";

export default class Kick extends Command {
    constructor() {
        super({
            name: "kick",
            description: "kicks a member. usage: $kick @user [reason]",
            permissions: PermissionFlagsBits.KickMembers,
        });
    }

    async execute(message: Message, args: string[]) {
        if (!message.inGuild()) return;
        const member = await resolveMember(message, args[0]);
        if (!member) {
            await message.reply("you need to specify a member to kick (that user could not be found).");
            return;
        }
        const err = hierarchyError(message, member, "kick");
        if (err) {
            await message.reply(err);
            return;
        }
        const reason = args.slice(1).join(" ") || "no reason provided";
        await member.kick(`${message.author.username}: ${reason}`);
        await message.reply(`${member} was kicked. reason: ${reason} :V`);
        await sendLog(message.guild, {
            title: "user kicked :V",
            description: `**user:** ${member} (\`${member.id}\`)\n**moderator:** ${message.author}\n**offense:** ${reason}`,
            color: 0x00ff99,
        });
    }
}

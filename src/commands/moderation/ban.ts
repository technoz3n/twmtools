import { PermissionFlagsBits, type Message } from "discord.js";
import { Command } from "../command.ts";
import { sendLog } from "../../lib/log.ts";
import { hierarchyError, resolveMember } from "../../lib/members.ts";

export default class Ban extends Command {
    constructor() {
        super({
            name: "ban",
            description: "bans a member (or a raw user id). usage: $ban @user [reason]",
            permissions: PermissionFlagsBits.BanMembers,
        });
    }

    async execute(message: Message, args: string[]) {
        if (!message.inGuild()) return;
        const reason = args.slice(1).join(" ") || "no reason provided";
        const member = await resolveMember(message, args[0]);

        let label: string;
        let id: string;
        if (member) {
            const err = hierarchyError(message, member, "ban");
            if (err) {
                await message.reply(err);
                return;
            }
            id = member.id;
            label = `${member}`;
        } else {
            const rawId = args[0]?.match(/^(?:<@!?)?(\d{17,20})>?$/)?.[1];
            if (!rawId) {
                await message.reply("you need to specify a member to ban (that user could not be found).");
                return;
            }
            id = rawId;
            label = `<@${id}>`;
        }

        await message.guild.members.ban(id, { reason: `${message.author.username}: ${reason}` });
        await message.reply(`banned **${label}** reason: ${reason} :V`);
        await sendLog(message.guild, {
            title: "user banned",
            description: `**user:** ${label} (\`${id}\`)\n**moderator:** ${message.author}\n**offense:** ${reason}`,
            color: 0xff4444,
        });
    }
}

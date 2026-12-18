import { PermissionFlagsBits, type Message } from "discord.js";
import { Command } from "../command.ts";
import { hierarchyError, resolveMember } from "../../lib/members.ts";

export default class Unmute extends Command {
    constructor() {
        super({
            name: "unmute",
            aliases: ["untimeout"],
            description: "removes a timeout. usage: $unmute @user",
            permissions: PermissionFlagsBits.ModerateMembers,
        });
    }

    async execute(message: Message, args: string[]) {
        if (!message.inGuild()) return;
        const member = await resolveMember(message, args[0]);
        if (!member) {
            await message.reply("you need to specify a member to unmute (that user could not be found).");
            return;
        }
        const err = hierarchyError(message, member, "unmute");
        if (err) {
            await message.reply(err);
            return;
        }
        if (!member.isCommunicationDisabled()) {
            await message.reply(`${member.displayName} is not currently muted.`);
            return;
        }

        await member.timeout(null, `unmute by ${message.author.username} (${message.author.id})`);
        await member
            .send(`your timeout in **${message.guild.name}** has been manually removed by a moderator. it's your lucky day!`)
            .catch(() => {});
        await message.reply(`**${member.user.username}** has been **unmuted**.`);
    }
}

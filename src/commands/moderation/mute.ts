import { PermissionFlagsBits, type Message } from "discord.js";
import { Command } from "../command.ts";
import { sendLog } from "../../lib/log.ts";

const maxMinutes = 28 * 24 * 60;

export default class Mute extends Command {
    constructor() {
        super({
            name: "mute",
            aliases: ["timeout"],
            description: "times out a member. usage: $mute @user <minutes> [reason]",
            permissions: PermissionFlagsBits.ModerateMembers,
        });
    }

    async execute(message: Message, args: string[]) {
        if (!message.inGuild()) return;
        const [target, rawMinutes, ...rest] = args;
        const minutes = Number(rawMinutes);
        if (!target || !Number.isInteger(minutes)) {
            await message.reply("usage: `$mute @user 5 nsfw`");
            return;
        }

        const id = target.replace(/\D/g, ""); //this works for <@userId> mentions and raw IDs
        const member = await message.guild.members.fetch(id).catch(() => null);
        if (!member) return void (await message.reply("that user could not be found."));

        if (member.id === message.author.id) return void (await message.reply("you can't mute yourself."));
        if (member.id === message.client.user.id) return void (await message.reply("i can't mute myself. common sense"));
        if (
            message.author.id !== message.guild.ownerId &&
            member.roles.highest.position >= message.member!.roles.highest.position
        ) {
            return void (await message.reply(`you can't mute ${member.displayName}, they have an equal or higher role.`));
        }
        if (!member.moderatable) {
            return void (await message.reply(`i can't mute ${member.displayName} (role hierarchy or missing permission).`));
        }
        if (minutes < 1 || minutes > maxMinutes) {
            return void (await message.reply(`duration must be between 1 minute and 28 days (${maxMinutes} minutes).`));
        }

        const reason = rest.join(" ") || "no reason provided";
        await member.timeout(minutes * 60_000, `timeout by ${message.author.username} (${message.author.id}): ${reason}`);

        await member
            .send(`you were timed out in **${message.guild.name}** for **${minutes} minutes**. :V\nreason: **${reason}**`)
            .catch(() => {});
        await sendLog(message.guild, {
            title: "user muted",
            description: `**user:** ${member} (\`${member.id}\`)\n**moderator:** ${message.author}\n**reason:** ${reason}`,
            color: 0xff0000,
        });
        await message.reply(`muted **@${member.user.username}**.\n-# reason: ${reason}`);
    }
}

import { PermissionFlagsBits, type Message } from "discord.js";
import { Command } from "../command.ts";
import { getGuildConfig } from "../../config.ts";
import { getOrCreateRole } from "../../lib/roles.ts";
import { hierarchyError, resolveMember } from "../../lib/members.ts";

export default class Quarantine extends Command {
    constructor() {
        super({
            name: "quarantine",
            aliases: ["q"],
            description: "toggles the quarantine role (swaps out 'verified'). usage: $q @user",
            permissions: PermissionFlagsBits.ManageRoles,
        });
    }

    async execute(message: Message, args: string[]) {
        if (!message.inGuild()) return;
        const roleName = getGuildConfig(message.guildId).quarantineRoleName;
        if (!roleName) {
            await message.reply("no quarantine role set. use `$setconfig quarrantineRoleName <name>` first.");
            return;
        }

        const member = await resolveMember(message, args[0]);
        if (!member) {
            await message.reply("you need to specify a member to quarantine (that user could not be found).");
            return;
        }
        const err = hierarchyError(message, member, "quarantine");
        if (err) {
            await message.reply(err);
            return;
        }

        const role = await getOrCreateRole(message.guild, roleName, "quarantine command used");
        const verified = message.guild.roles.cache.find((r) => r.name === "verified");

        if (member.roles.cache.has(role.id)) {
            await member.roles.remove(role, "quarantine removed");
            if (verified) await member.roles.add(verified);
            await message.reply(`${member} is no longer quarantined.`);
        } else {
            if (verified && member.roles.cache.has(verified.id)) await member.roles.remove(verified);
            await member.roles.add(role, "quarantined");
            await message.reply(`${member} has been quarantined.`);
        }
    }
}

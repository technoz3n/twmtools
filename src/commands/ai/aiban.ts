import { PermissionFlagsBits, type Message } from "discord.js";
import { Command } from "../command.ts";
import { getGuildConfig, saveConfig } from "../../config.ts";
import { resolveMember } from "../../lib/members.ts";

export default class AiBan extends Command {
    constructor() {
        super({
            name: "aiban",
            description: "bans a member from using $ai. usage: $aiban @user",
            permissions: PermissionFlagsBits.ManageGuild,
        });
    }

    async execute(message: Message, args: string[]) {
        if (!message.inGuild()) return;
        const member = await resolveMember(message, args[0]);
        if (!member) {
            await message.reply("you need to specify a member to ban from the ai (that user could not be found).");
            return;
        }

        const cfg = getGuildConfig(message.guildId);
        if (cfg.aiBanned.includes(member.id)) {
            await message.reply({ content: `${member} is already banned from using ai.`, allowedMentions: { parse: [] } });
            return;
        }
        cfg.aiBanned.push(member.id);
        await saveConfig();
        await message.reply({ content: `${member} is banned from using ai.`, allowedMentions: { parse: [] } });
    }
}

import { PermissionFlagsBits, type Message } from "discord.js";
import { Command } from "../command.ts";
import { getGuildConfig, saveConfig } from "../../config.ts";
import { resolveMember } from "../../lib/members.ts";

export default class AiUnban extends Command {
    constructor() {
        super({
            name: "aiunban",
            description: "unbans a member from using $ai. usage: $aiunban @user",
            permissions: PermissionFlagsBits.ManageGuild,
        });
    }

    async execute(message: Message, args: string[]) {
        if (!message.inGuild()) return;
        const member = await resolveMember(message, args[0]);
        if (!member) {
            await message.reply("you need to specify a member to unban from the ai (that user could not be found).");
            return;
        }

        const cfg = getGuildConfig(message.guildId);
        if (!cfg.aiBanned.includes(member.id)) {
            await message.reply("this user is not ai banned.");
            return;
        }
        cfg.aiBanned = cfg.aiBanned.filter((id) => id !== member.id);
        await saveConfig();
        await message.reply({ content: `${member} is unbanned from ai.`, allowedMentions: { parse: [] } });
    }
}

import { PermissionFlagsBits, type Message } from "discord.js";
import { Command } from "../command.ts";
import { getGuildConfig } from "../../config.ts";
import { getOrCreateRole } from "../../lib/roles.ts";

export default class MOverride extends Command {
    constructor() {
        super({
            name: "moverride",
            description: "applies send_messages=false overrides for the silenced role in every channel",
            permissions: PermissionFlagsBits.ManageChannels,
        });
    }

    async execute(message: Message) {
        if (!message.inGuild()) return;
        const { silencedRoleName } = getGuildConfig(message.guildId);
        const role = await getOrCreateRole(message.guild, silencedRoleName, "moverride used");

        let ok = 0;
        let failed = 0;
      for (const channel of message.guild.channels.cache.values()) {
          if (channel.isThread()) continue;
            try {
                await channel.permissionOverwrites.edit(role, { SendMessages: false, Speak: false });
                ok++;
            } catch {
                failed++;
            }
        }
        await message.reply(`mute overrides applied to **${ok}** channels. (**${failed}** failed/ignored)`);
    }
}

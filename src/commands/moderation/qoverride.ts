import { PermissionFlagsBits, type Message } from "discord.js";
import { Command } from "../command.ts";
import { getGuildConfig } from "../../config.ts";
import { getOrCreateRole } from "../../lib/roles.ts";

export default class QOverride extends Command {
    constructor() {
        super({
            name: "qoverride",
            description: "re-applies quarantine role overrides: hides every channel except noChannelsRoleName",
            permissions: PermissionFlagsBits.ManageChannels,
        });
    }

    async execute(message: Message) {
        if (!message.inGuild()) return;
        const cfg = getGuildConfig(message.guildId);
        if (!cfg.quarantineRoleName || !cfg.noChannelsName) {
            await message.reply("set `quarantineRoleName` and `noChannelsName` with `$setconfig` first.");
            return;
        }

        const role = await getOrCreateRole(message.guild, cfg.quarantineRoleName, "qoverride used");
        const safe = message.guild.channels.cache.find((c) => c.name === cfg.noChannelsName);
        if (!safe) {
            await message.reply(`the **#${cfg.noChannelsName}** channel does not exist. please create it.`);
            return;
        }

        let ok = 0;
        let failed = 0;
      for (const channel of message.guild.channels.cache.values()) {
          if (channel.isThread()) continue;
            try {
                if (channel.id === safe.id) {
                    await channel.permissionOverwrites.edit(role, { ViewChannel: true, SendMessages: false, Speak: false });
                } else {
                    await channel.permissionOverwrites.edit(role, { ViewChannel: false, SendMessages: false, Speak: false });
                }
                ok++;
            } catch {
                failed++;
            }
        }
        await message.reply(`quarantine overrides applied to **${ok}** channels. (**${failed}** failed/ignored)`);
    }
}

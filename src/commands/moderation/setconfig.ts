import { EmbedBuilder, PermissionFlagsBits, type Message } from "discord.js";
import { Command } from "../command.ts";
import { getGuildConfig, saveConfig } from "../../config.ts";

const idKeys = ["banRoleID", "jailChannelID", "autoBanChannelID", "autoMuteChannelID", "logChannelID"];
const nameKeys = ["quarantineRoleName", "noChannelsName", "silencedRoleName", "protectedRoleName"];
const allKeys = [...idKeys, ...nameKeys];
const required = ["silencedRoleName", "protectedRoleName"];

export default class SetConfig extends Command {
    constructor() {
        super({
            name: "setconfig",
            description: "view/set server config. usage: $setconfig [key] [id/name/none]",
            permissions: PermissionFlagsBits.Administrator,
        });
    }

    async execute(message: Message, args: string[]) {
        if (!message.inGuild()) return;
        const cfg = getGuildConfig(message.guildId);
        const [rawKey, ...rest] = args;

        if (!rawKey) {
            const embed = new EmbedBuilder()
                .setColor("DarkPurple")
                .setTitle(`config for ${message.guild.name}`)
                .setDescription(
                    [...idKeys, ...nameKeys].map((k) => `**${k}:** \`${(cfg as any)[k] ?? "none"}\``).join("\n"),
                );
            await message.reply({ embeds: [embed] });
            return;
        }

        const key = allKeys.find((k) => k.toLowerCase() === rawKey.toLowerCase());
        if (!key) {
            await message.reply(`invalid key. valid keys: \`${allKeys.join(", ")}\``);
            return;
        }

        const raw = rest.join(" ").trim();
        if (!raw) {
            await message.reply(`usage: \`$setconfig ${key} <value|none>\``);
            return;
        }
        const unset = ["none", "null"].includes(raw.toLowerCase());
        const target = cfg as unknown as Record<string, string | null>;

        if (idKeys.includes(key)) {
            const id = unset ? null : raw.match(/\d{17,20}/)?.[0];
            if (id === undefined) {
                await message.reply("that doesn't look like an id, mention or `none`.");
                return;
            }
            target[key] = id;
        } else {
            if (unset && required.includes(key)) {
                await message.reply(`\`${key}\` can't be unset, give it a new name instead.`);
                return;
            }
            target[key] = unset ? null : raw;
        }

        await saveConfig();
        await message.reply(`✅ \`${key}\` set to \`${target[key] ?? "none"}\` for **${message.guild.name}**.`);
    }
}

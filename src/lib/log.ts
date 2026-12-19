import { EmbedBuilder, type Guild, PermissionFlagsBits } from "discord.js";
import { getGuildConfig } from "../config";

interface LogOptions {
  title: string;
  description: string;
  color?: number;
  authorName?: string;
  authorIconUrl?: string;
}

export async function sendLog(guild: Guild, opts: LogOptions) {
  const id = getGuildConfig(guild.id).logChannelID;
  if (!id) return;
  const channel = guild.channels.cache.get(id);
  if (!channel?.isTextBased() || channel.isDMBased()) return;
  if (!channel.permissionsFor(guild.members.me!)?.has(PermissionFlagsBits.SendMessages)) return;

  const embed = new EmbedBuilder()
    .setTitle(opts.title)
    .setDescription(opts.description.slice(0, 4000))
    .setColor(opts.color ?? 0x2b2d31)
    .setTimestamp()
    .setFooter({ text: "sucks to suck" });
  if (opts.authorName)
    embed.setAuthor({ name: opts.authorName, iconURL: opts.authorIconUrl });
  await channel.send({ embeds: [embed] }).catch(() => {});
}

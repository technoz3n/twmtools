import { EmbedBuilder, PermissionFlagsBits, type Message } from "discord.js";
import type { CommandHandler } from "../commandHandler.ts";
import { getGuildConfig } from "../config.ts";
import { filteredTerms } from "../lib/filter.ts";
import { sendLog } from "../lib/log.ts";
import { runAi } from "../commands/ai/ai.ts";
import { isAiReply } from "../lib/ai.ts";

const prefix = "$";
const ownerId = "1152050115964567563";
const execRoleName = "$"; // TODO: use a role id

const min = 60_000;
const maxTimeout = 28 * 24 * 60 * min;

async function automod(message: Message<true>): Promise<boolean> {
  const { member, guild } = message;
  if (!member) return false;
  const cfg = getGuildConfig(guild.id);
  const isAdmin = member.permissions.has(PermissionFlagsBits.Administrator);

  const lowered = message.content.toLowerCase();
  const term = filteredTerms.find((t) => lowered.includes(t));
  if (term) {
    await message.delete().catch(() => {});
    await member.timeout(5 * min, `filtered term: ${term}`).catch(() => {});
    await sendLog(guild, {
      title: " ",
      description:
        `${member}\n\n**Code:** \`${term}\`\n\n` +
        `**Punishment:** MODERATE_TIMEOUT, DELETE\n\n` +
        `**HARMFUL_TERMS:** \`\`\`${message.content.slice(0, 900)}\`\`\``,
      color: 0x000000,
      authorName: member.user.username,
      authorIconUrl: member.displayAvatarURL(),
    });
    return true;
  }

  if (isAdmin) return false;

  if (
    message.content.includes("@everyone") ||
    message.content.includes("@here")
  ) {
    await message.delete().catch(() => {});
    await member
      .timeout(10 * min, "auto-moderation: @everyone / @here ping")
      .catch(() => {});
    await sendLog(guild, {
      title: "⚠️ anti-ping: 10 min timeout",
      description:
        `**User:** ${member} (\`${member.id}\`)\n` +
        `**Punishment:** MESSAGE_DELETE, TIMEOUT (10 min).\n` +
        `**Code:** attempted to ping \`@everyone\` or \`@here\``,
      color: 0xffa500,
    });
    return true;
  }

  if (
    cfg.banRoleID &&
    cfg.jailChannelID &&
    message.channelId === cfg.autoBanChannelID
  ) {
    await message.delete().catch(() => {});
    const role = guild.roles.cache.get(cfg.banRoleID);
    if (role && !member.roles.cache.has(role.id)) {
      try {
        await member.roles.add(role, "sent message in auto-ban channel");
        const jail = guild.channels.cache.get(cfg.jailChannelID);
        if (jail?.isTextBased()) {
          await jail.send(
            `${member}, you have been restricted for sending a message in a secured channel. ` +
              `a moderator will review your account shortly.`,
          );
        }
        await sendLog(guild, {
          title: "auto-restriction role applied",
          description:
            `**User:** ${member} (\`${member.id}\`)\n**Role added:** ${role.name}\n` +
            `**Violation:** Spoke in auto-ban channel: ${message.channel}`,
          color: 0xff4444,
        });
      } catch (err) {
        console.error("auto-ban failed:", err);
      }
    }
    return true;
  }

  if (cfg.autoMuteChannelID && message.channelId === cfg.autoMuteChannelID) {
    await message.delete().catch(() => {});
    const now = Date.now();
    const until = member.communicationDisabledUntilTimestamp;
    const remaining = until && until > now ? until - now : 0;
    const duration =
      remaining > 0
        ? Math.min(Math.max(remaining * 2, 5 * min), maxTimeout)
        : 5 * min;
    const minutes = Math.round(duration / min);

    try {
      await member.timeout(
        duration,
        remaining > 0
          ? "stacked auto-mute (spoke while muted)"
          : "auto-mute channel violation",
      );
    } catch {
      return true;
    }
    await member
      .send(
        remaining > 0
          ? `You spoke in a restricted channel, so your timeout increased.\nNew timeout: **${minutes} minutes**.`
          : `You were timed out for ${minutes} minutes for talking in a restricted channel.`,
      )
      .catch(() => {});
    await sendLog(guild, {
      title: remaining > 0 ? "Auto-mute stacked" : "Auto-mute applied",
      description: `**User:** ${member}\n**New timeout:** ${minutes} minutes\n**Violation:** spoke in restricted channel`,
      color: 0xf2a900,
    });
    return true;
  }
  return false;
}

async function dispatch(message: Message, handler: CommandHandler) {
  if (!message.content.startsWith(prefix)) return;
  const [requested, ...args] = message.content
    .slice(prefix.length)
    .trim()
    .split(/\s+/);
  if (!requested) return;

  const command = handler.getCommand(requested.toLowerCase());
  if (!command) return;

  const isOwner = message.author.id === ownerId;
  if (command.ownerOnly && !isOwner) {
    await message.reply("you do not own this bot.");
    return;
  }
  if (!isOwner) {
    if (command.permissions) {
      if (!message.member?.permissions.has(command.permissions)) {
        await message.reply("you don't have the permissions for that.");
        return;
      }
    } else if (!command.public) {
      const hasExec = message.member?.roles.cache.some(
        (r) => r.name === execRoleName,
      );
      if (!hasExec) {
        await message.reply("you dont get access cause youre not techy!");
        return;
      }
    }
  }

  try {
    await command.execute(message, args);
  } catch (err) {
    const errorEmbed = new EmbedBuilder()
      .setColor("DarkPurple")
      .setTitle("error")
      .setDescription(`${err}`)
      .setTimestamp();
    await message.reply({
      content: "that command exploded, so heres why!",
      embeds: [errorEmbed],
    });
  }
}
async function handleAiReply(message: Message<true>): Promise<boolean> {
  const refId = message.reference?.messageId;
  if (!refId || !isAiReply(refId)) return false;
  if (message.content.startsWith(prefix)) return false;
  const text = message.content.trim();
  if (!text) return false;

  try {
    await runAi(message, text);
  } catch (err) {
    console.error("ai reply failed:", err);
  }
  return true;
}
export function createMessageCreate(handler: CommandHandler) {
  return async (message: Message) => {
    if (message.author.bot || !message.inGuild()) return;
    if (await automod(message)) return;
    if (await handleAiReply(message)) return;
    await dispatch(message, handler);
  };
}

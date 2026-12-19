import { PermissionFlagsBits, type Message } from "discord.js";
import { Command } from "../command.ts";
import { getGuildConfig } from "../../config.ts";
import {
  aiConfigured,
  askAi,
  clearContext,
  markAiReply,
} from "../../lib/ai.ts";

const cooldownMs = 5000;
const maxInputChars = 1500;
const lastUsed = new Map<string, number>();

const contextKeyFor = (message: Message<true>) =>
  `${message.guildId}:${message.channelId}:${message.author.id}`;

export async function runAi(message: Message<true>, text: string) {
  if (!aiConfigured) {
    await message.reply("ai is not available as it is not configured.");
    return;
  }

  const cfg = getGuildConfig(message.guildId);
  if (cfg.aiBanned.includes(message.author.id)) {
    await message.reply("you are banned from using ai.");
    return;
  }

  if (text.length > maxInputChars) {
    await message.reply(
      `that's too long (${text.length} characters, max ${maxInputChars}).`,
    );
    return;
  }

  const now = Date.now();
  const last = lastUsed.get(message.author.id) ?? 0;
  if (now - last < cooldownMs) {
    await message.reply("yo slow down a little.");
    return;
  }
  lastUsed.set(message.author.id, now);

  const isAdmin =
    message.member?.permissions.has(PermissionFlagsBits.Administrator) ?? false;
  if ("sendTyping" in message.channel)
    await message.channel.sendTyping().catch(() => {});

  let reply = await askAi(text, isAdmin, contextKeyFor(message));
  if (reply.length > 2000) reply = reply.slice(0, 1997) + "...";

  const sent = await message.reply({
    content: reply,
    allowedMentions: { parse: [] },
  });
  markAiReply(sent.id);
}

export default class Ai extends Command {
  constructor() {
    super({
      name: "ai",
      description:
        "ask the ai a question. usage: $ai <message> (reply to its answer to keep chatting, $ai reset to start over)",
      public: true,
    });
  }

  async execute(message: Message, args: string[]) {
    if (!message.inGuild()) return;

    const text = args.join(" ").trim();
    if (!text) {
      await message.reply("provide a message.");
      return;
    }

    if (["reset", "clear"].includes(text.toLowerCase())) {
      clearContext(contextKeyFor(message));
      await message.reply("conversation cleared.");
      return;
    }

    await runAi(message, text);
  }
}

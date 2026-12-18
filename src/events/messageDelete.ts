import type { Message, PartialMessage } from "discord.js";
import { sendLog } from "../lib/log.ts";
import { snipeCache } from "../lib/snipe.ts";

export async function onMessageDelete(message: Message | PartialMessage) {
    if (message.partial || message.author.bot || !message.inGuild()) return;
    snipeCache.set(message.channelId, {
        author: message.author,
        content: message.content,
        attachments: [...message.attachments.values()],
        time: message.createdAt,
    });
    const text = message.content ? message.content.slice(0, 1000) : "*(no text content)*";
    let description =
        `**Author:** ${message.author} (\`${message.author.id}\`)\n` +
        `**Channel:** ${message.channel}\n**Content:**\n\`\`\`\n${text}\n\`\`\``;
    if (message.attachments.size) {
        description += `\n**Attachments:**\n` + message.attachments.map((a) => `[${a.name}](${a.url})`).join("\n");
    }
    await sendLog(message.guild, { title: "message deleted", description, color: 0xff0000 });
}

import { EmbedBuilder, PermissionFlagsBits, type Message } from "discord.js";
import { Command } from "../command.ts";
import { snipeCache } from "../../lib/snipe.ts";

export default class Snipe extends Command {
    constructor() {
        super({
            name: "snipe",
            description: "shows the last deleted message in this channel",
            permissions: PermissionFlagsBits.ManageMessages,
        });
    }

    async execute(message: Message) {
        const data = snipeCache.get(message.channelId);
        if (!data) {
            await message.reply("there's nothing to snipe.");
            return;
        }

        const embed = new EmbedBuilder()
            .setTitle("Sniped message")
            .setDescription(data.content || "[no text content]")
            .setColor("DarkButNotBlack")
            .setTimestamp(data.time)
            .setAuthor({ name: data.author.username, iconURL: data.author.displayAvatarURL() })
            .setFooter({ text: `sniped message from ${data.author.username}` });

        const first = data.attachments[0];
        if (first) {
            if (first.contentType?.startsWith("image/")) {
                embed.setImage(first.url);
            } else {
                embed.setDescription(`${data.content || ""}\n\n[Attachment: ${first.name}](${first.url})`.trim());
            }
        }
        await message.reply({ embeds: [embed] });
    }
}

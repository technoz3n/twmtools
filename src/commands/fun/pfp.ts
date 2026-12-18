import { EmbedBuilder, type Message } from "discord.js";
import { Command } from "../command.ts";
import { resolveMember } from "../../lib/members.ts";

export default class Pfp extends Command {
    constructor() {
        super({ name: "pfp", description: "shows someone's avatar. usage: $pfp [@user]", public: true });
    }

    async execute(message: Message, args: string[]) {
        if (!message.inGuild()) return;
        const member = args[0] ? await resolveMember(message, args[0]) : message.member;
        if (!member) {
            await message.reply("that user could not be found.");
            return;
        }
        const embed = new EmbedBuilder()
            .setTitle(`${member.displayName}'s avatar`)
            .setImage(member.displayAvatarURL({ size: 1024 }))
            .setColor(member.displayColor || 0x3498db);
        await message.reply({ embeds: [embed] });
    }
}

import { EmbedBuilder, type Message } from "discord.js";
import { Command } from "../command.ts";
import { resolveMember } from "../../lib/members.ts";

export default class UserInfo extends Command {
    constructor() {
        super({ name: "userinfo", description: "shows info about a member. usage: $userinfo [@user]", public: true });
    }

    async execute(message: Message, args: string[]) {
        if (!message.inGuild()) return;
        const member = args[0] ? await resolveMember(message, args[0]) : message.member;
        if (!member) {
            await message.reply("that user could not be found.");
            return;
        }

        const roles = member.roles.cache.filter((r) => r.id !== message.guildId).sort((a, b) => b.position - a.position);
        let roleText = roles.map((r) => r.toString()).join(", ") || "None";
        if (roleText.length > 1000) roleText = roleText.slice(0, 1000).replace(/,[^,]*$/, "") + ", ...";

        const joined = member.joinedTimestamp ? `<t:${Math.floor(member.joinedTimestamp / 1000)}:f>` : "N/A";
        const embed = new EmbedBuilder()
            .setTitle(`👤 ${member.displayName}'s info`)
            .setColor(member.displayColor || 0x3498db)
            .setThumbnail(member.displayAvatarURL())
            .addFields(
                { name: "ID", value: `\`${member.id}\``, inline: true },
                { name: "Created On", value: `<t:${Math.floor(member.user.createdTimestamp / 1000)}:f>`, inline: true },
                { name: "Joined On", value: joined, inline: true },
                { name: `Roles (${roles.size})`, value: roleText },
            );
        await message.reply({ embeds: [embed] });
    }
}

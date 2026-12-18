import { EmbedBuilder, type ChatInputCommandInteraction, type GuildMember, type Message, type User } from "discord.js";
import { Command } from "../command.ts";
import { resolveMember } from "../../lib/members.ts";

function infoEmbed(user: User, member: GuildMember | null) {
    const embed = new EmbedBuilder()
        .setTitle(`👤 ${member?.displayName ?? user.displayName}'s info`)
        .setColor(member?.displayColor || 0x3498db)
        .setThumbnail((member ?? user).displayAvatarURL())
        .addFields(
            { name: "ID", value: `\`${user.id}\``, inline: true },
            { name: "Created On", value: `<t:${Math.floor(user.createdTimestamp / 1000)}:f>`, inline: true },
        );

    if (member) {
        const joined = member.joinedTimestamp ? `<t:${Math.floor(member.joinedTimestamp / 1000)}:f>` : "N/A";
        const roles = member.roles.cache.filter((r) => r.id !== member.guild.id).sort((a, b) => b.position - a.position);
        let roleText = roles.map((r) => r.toString()).join(", ") || "None";
        if (roleText.length > 1000) roleText = roleText.slice(0, 1000).replace(/,[^,]*$/, "") + ", ...";
        embed.addFields({ name: "Joined On", value: joined, inline: true }, { name: `Roles (${roles.size})`, value: roleText });
    }
    return embed;
}

export default class UserInfo extends Command {
    constructor() {
        super({
            name: "userinfo",
            description: "shows info about a member. usage: $userinfo [@user]",
            public: true,
            slash: {
                description: "shows info about a user",
                options: (b) => b.addUserOption((o) => o.setName("user").setDescription("who (default: you)")),
            },
        });
    }

    async execute(message: Message, args: string[]) {
        if (!message.inGuild()) return;
        const member = args[0] ? await resolveMember(message, args[0]) : message.member;
        if (!member) {
            await message.reply("that user could not be found.");
            return;
        }
        await message.reply({ embeds: [infoEmbed(member.user, member)] });
    }

    override async executeSlash(interaction: ChatInputCommandInteraction) {
        const user = interaction.options.getUser("user") ?? interaction.user;
        const member = interaction.guild ? await interaction.guild.members.fetch(user.id).catch(() => null) : null;
        await interaction.reply({ embeds: [infoEmbed(user, member)] });
    }
}

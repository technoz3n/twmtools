import { EmbedBuilder, type ChatInputCommandInteraction, type Message } from "discord.js";
import { Command } from "../command.ts";

const WIKI = "https://upload.wikimedia.org/wikipedia/en/thumb";

const discography: { title: string; description: string; image?: string; color: number }[] = [
    { title: "House of Balloons", description: "2011 Mixtape", image: `${WIKI}/8/8a/The_Weeknd_-_House_of_Balloons.png/250px-The_Weeknd_-_House_of_Balloons.png`, color: 0x333333 },
    { title: "Kiss Land", description: "2013 Studio Album", image: `${WIKI}/e/ed/The_Weeknd_-_Kiss_Land.png/250px-The_Weeknd_-_Kiss_Land.png`, color: 0x4d804d },
    { title: "King of the Fall", description: "2014 Single", image: `${WIKI}/1/12/King_of_the_Fall_-_The_Weeknd_%282020_Cover%29.jpeg/250px-King_of_the_Fall_-_The_Weeknd_%282020_Cover%29.jpeg`, color: 0xffcc00 },
    { title: "Beauty Behind the Madness", description: "2015 Studio Album", image: `${WIKI}/b/bd/The_Weeknd_-_Beauty_Behind_the_Madness.png/250px-The_Weeknd_-_Beauty_Behind_the_Madness.png`, color: 0xffcc00 },
    { title: "Starboy", description: "2016 Studio Album", image: `${WIKI}/3/39/The_Weeknd_-_Starboy.png/250px-The_Weeknd_-_Starboy.png`, color: 0xcf2222 },
    { title: "My Dear Melancholy,", description: "2018 EP", image: `${WIKI}/4/4d/MyDearMelancholy_-_album_by_The_Weeknd.jpg/250px-MyDearMelancholy_-_album_by_The_Weeknd.jpg`, color: 0x000000 },
    { title: "After Hours", description: "2020 Studio Album", image: `${WIKI}/c/c1/The_Weeknd_-_After_Hours.png/250px-The_Weeknd_-_After_Hours.png`, color: 0x990000 },
    { title: "Dawn FM", description: "2022 Studio Album", image: `${WIKI}/b/b9/The_Weeknd_-_Dawn_FM.png/250px-The_Weeknd_-_Dawn_FM.png`, color: 0x999999 },
    { title: "Hurry Up Tomorrow", description: "2025 Studio Album", color: 0x000000 },
];

function xoEmbed(requesterName: string, requesterIcon: string) {
    const pick = discography[Math.floor(Math.random() * discography.length)]!;
    const embed = new EmbedBuilder()
        .setTitle(pick.title)
        .setDescription(`**Album/Single/EP/Mixtape:** ${pick.description}`)
        .setColor(pick.color)
        .setFooter({ text: `Requested by ${requesterName} | Keep it ﾒˇ𝘰 <3`, iconURL: requesterIcon });
    if (pick.image) embed.setImage(pick.image);
    return embed;
}

export default class Xo extends Command {
    constructor() {
        super({ name: "xo", description: "random The Weeknd album/single embed", public: true, slash: {} });
    }

    async execute(message: Message) {
        const name = message.member?.displayName ?? message.author.username;
        await message.reply({ embeds: [xoEmbed(name, message.author.displayAvatarURL())] });
    }

    override async executeSlash(interaction: ChatInputCommandInteraction) {
        await interaction.reply({ embeds: [xoEmbed(interaction.user.displayName, interaction.user.displayAvatarURL())] });
    }
}

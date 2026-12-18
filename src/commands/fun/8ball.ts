import { EmbedBuilder, type Message } from "discord.js";
import { Command } from "../command.ts";

const responses = [
    "It is certain.", "It is decidedly so.", "Without a doubt.", "Yes, definitely.", "You may rely on it.",
    "As I see it, yes.", "Most likely.", "Outlook good.", "Yes.", "Signs point to yes.",
    "Reply hazy, try again.", "Ask again later.", "Better not tell you now.", "Cannot predict now.", "Concentrate and ask again.",
    "Don't count on it.", "My reply is no.", "My sources say no.", "Outlook not so good.", "Very doubtful.",
];

export default class EightBall extends Command {
    constructor() {
        super({
            name: "8ball",
            aliases: ["magic8", "ask"],
            description: "ask the magic 8-ball. usage: $8ball <question>",
            public: true,
        });
    }

    async execute(message: Message, args: string[]) {
        const question = args.join(" ").trim();
        if (!question) {
            await message.reply("you need to ask a question.");
            return;
        }
        const answer = responses[Math.floor(Math.random() * responses.length)]!;
        const embed = new EmbedBuilder()
            .setTitle("🔮 the magic 8-Ball says...")
            .setColor(0x000000)
            .addFields(
                { name: "your question", value: `*${question.slice(0, 1000)}*` },
                { name: "the 8-Ball says", value: `**${answer}**` },
            );
        await message.reply({ embeds: [embed], allowedMentions: { parse: [] } });
    }
}

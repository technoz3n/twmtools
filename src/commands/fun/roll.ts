import type { ChatInputCommandInteraction, Message } from "discord.js";
import { Command } from "../command.ts";

export default class Roll extends Command {
  constructor() {
    super({
      name: "roll",
      description: "rolls a die. usage: $roll [sides]",
      public: true,
      slash: {
        options: (b) =>
          b.addIntegerOption((o) =>
            o
              .setName("sides")
              .setDescription("number of sides (default 6)")
              .setMinValue(1),
          ),
      },
    });
  }

  async execute(message: Message, args: string[]) {
    const sides = args[0] ? Number(args[0]) : 6;
    if (!Number.isInteger(sides) || sides < 1) {
      await message.reply("i need at least 1 side to roll!");
      return;
    }
    await message.reply(
      `🎲 you rolled a ${Math.floor(Math.random() * sides) + 1}!`,
    );
  }
  override async executeSlash(interaction: ChatInputCommandInteraction) {
    const sides = interaction.options.getInteger("sides") ?? 6;
    await interaction.reply(
      `🎲 you rolled a ${Math.floor(Math.random() * sides) + 1}!`,
    );
  }
}

import type { ChatInputCommandInteraction, Message } from "discord.js";
import { Command } from "../command.ts";

export default class Cat extends Command {
  constructor() {
    super({
      name: "cat",
      description: "do not the cat",
      public: true,
      slash: {},
    });
  }
  async execute(message: Message) {
    await message.reply("Do **not** the cat :x:");
  }
  override async executeSlash(interaction: ChatInputCommandInteraction) {
    await interaction.reply("Do **not** the cat :x:");
  }
}

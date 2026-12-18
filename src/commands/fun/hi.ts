import type { ChatInputCommandInteraction, Message } from "discord.js";
import { Command } from "../command.ts";

export default class Hi extends Command {
  constructor() {
    super({ name: "hi", description: "says hello", public: true, slash: {} });
  }
  async execute(message: Message) {
    await message.reply(
      "Hello! How are you doing today? Scientists reveal the hi",
    );
  }
  override async executeSlash(interaction: ChatInputCommandInteraction) {
    await interaction.reply(
      "Hello! How are you doing today? Scientists reveal the hi",
    );
  }
}

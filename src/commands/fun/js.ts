import type { ChatInputCommandInteraction, Message } from "discord.js";
import { Command } from "../command.ts";

export default class Js extends Command {
  constructor() {
    super({
      name: "js",
      description: "a fun fact about javascript",
      public: true,
      slash: {},
    });
  }
  async execute(message: Message) {
    await message.reply(
      "Did you know? The jacascript program labguage was created by Michael Javascript 34 years ago? Google javascript rule 34 for more info",
    );
  }
  override async executeSlash(interaction: ChatInputCommandInteraction) {
    await interaction.reply(
      "Did you know? The jacascript program labguage was created by Michael Javascript 34 years ago? Google javascript rule 34 for more info",
    );
  }
}

import { PermissionFlagsBits, type Message } from "discord.js";
import { Command } from "../command.ts";
import { sendLog } from "../../lib/log.ts";

export default class Purge extends Command {
  constructor() {
    super({
      name: "purge",
      description:
        "deletes the last N messages (1-99, default 10). usage: $purge [amount]",
      permissions: PermissionFlagsBits.ManageMessages,
      aliases: ["clear"],
    });
  }

  async execute(message: Message, args: string[]) {
    if (!message.inGuild()) return;
    const amount = args[0] ? Number(args[0]) : 10;
    if (!Number.isInteger(amount) || amount < 1 || amount > 99) {
      await message.reply("give me a number between 1 and 99.");
      return;
    }
    const channel = message.channel;
    if (!("bulkDelete" in channel)) {
      await message.reply("i can't purge in this kind of channel.");
      return;
    }

    const deleted = await channel.bulkDelete(amount + 1, true);
    const count = Math.max(deleted.size - 1, 0);
    const note = await channel.send(`cleared ${count} messages.`);
    setTimeout(() => note.delete().catch(() => {}), 3000);

    await sendLog(message.guild, {
      title: "messages purged",
      description: `**channel:** ${channel}\n**moderator:** ${message.author}\n**amount:** ${count}`,
      color: 0x5865f2,
    });
  }
}

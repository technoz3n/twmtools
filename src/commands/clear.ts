import { Message } from "discord.js";
import { Command } from "./command";

export default class ClearCommand extends Command {
    constructor() {
        super({ name: "clear", description: "deletes specified number of messages in current channel" });
    }
    async execute(message: Message, args: string[]) {
        if (args[0]) {
            const num = Number(args[0]);
            const isPositiveNumber = Number.isInteger(num) && num > 0;
            if (isPositiveNumber && num <= 100) {
                const toDelete = await message.channel.messages.fetch({ limit: num + 1 });
                if ("bulkDelete" in message.channel) {
                    const deleted = await message.channel.bulkDelete(toDelete, true);
                    await message.channel.send(`${deleted.size} messages deleted by <@${message.author.id}> **(${message.author.username})**`);
                }
            }
            else {
                message.reply(`bullshit cannot delte "\`${args[0]}\`" because that is not number`);
            };
        }
        else {
            message.reply("idiot you need to specify messages to clear");
        }
    }
}
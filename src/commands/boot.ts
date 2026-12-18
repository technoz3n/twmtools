import type { Message } from "discord.js";
import { Command } from "./command.ts";
import { resolveMember } from "../lib/members.ts";

export default class Boot extends Command {
    constructor() {
        super({
            name: "boot",
            description: "joke ban. usage: $boot @user",
        });
    }

    async execute(message: Message, args: string[]) {
        if (!message.inGuild()) return;
        const member = await resolveMember(message, args[0]);
        if (!member) {
            await message.reply("you need to specify a member to boot (that user could not be found).");
            return;
        }
        if (member.id === message.author.id) {
            await message.reply("you can't boot yourself.");
            return;
        }
        if (member.id === message.client.user.id) {
            await message.reply("i can't boot myself.");
            return;
        }

        const future = Math.floor(Date.now() / 1000) + 300;
        await message.channel.send(
            `this user has several messages that need to be purged pre-ban, purging...ban commencing <t:${future}:R>`,
        );
    }
}

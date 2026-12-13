import { Client, Events, GatewayIntentBits, EmbedBuilder } from 'discord.js';
import { CommandHandler } from './commandHandler';
import path from "node:path";
const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent, GatewayIntentBits.GuildMembers] });
const messagePrefix = "$";
const roleName = "$";
export const handler = new CommandHandler();

// ill use $ just because i like it + terminal reference
const theToken = Bun.env.token;
if (!theToken) {
    throw new Error("fucking idiot missing token in env! dumbbass!");
}
await handler.loadCommands(path.join(import.meta.dir, "commands"));

// genuinely fucking despise coding btw
client.on(Events.ClientReady, readyClient => {
    console.log(`fuck you, but lolgged in as ${readyClient.user.tag}, aka ${readyClient.user.username}`);
});

client.on(Events.MessageCreate, async message => {
    if (message.author.bot) return;
    if (message.content.startsWith(messagePrefix)) {
        // do i have the required exec role?
        // please use role ids instead, im just too lazy to use them rn
        const hasExecRole = message.member?.roles.cache.some(role => role.name === roleName);
        if (message.author.id === "1152050115964567563" || hasExecRole) {
            const [requestedCommand, ...args] = message.content.slice(messagePrefix.length).trim().split(/\s+/);
            if (!requestedCommand) return;
            const command = handler.getCommand(requestedCommand.toLowerCase());
            if (!command) return;
            try {
                await command.execute(message, args);
            } catch (err) {
                const errorEmbed = new EmbedBuilder().setColor('DarkPurple').setTitle('error').setDescription(`${err}`).setTimestamp();
                await message.reply({
                    content: "that shit doesnt exist, or the command exploded, and heres why!",
                    embeds: [errorEmbed]
                });
            }
        } else {
            await message.reply("fucking idiot! you dont get acess cause you're not techy!!!");
        };
    };
});
client.login(theToken);
console.log("i hate myself!");
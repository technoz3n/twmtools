import { Client, Events, GatewayIntentBits } from 'discord.js';
import { CommandHandler } from './commandHandler';
const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent, GatewayIntentBits.GuildMembers] });
const messagePrefix = "$";
const roleName = "$";
const handler = new CommandHandler();
// todo: not implemented yet
// await handler.loadCommands("./commands");

//ill use $ just because i like it + terminal reference
const theToken = Bun.env.token;
if (!theToken) {
    throw new Error("fucking idiot missing token in env! dumbbass!");
}
//genuinely fucking despise coding btw
client.on(Events.ClientReady, readyClient => {
    console.log(`fuck you, but lolgged in as ${readyClient.user.tag}, aka ${readyClient.user.username}`);
});
client.on(Events.MessageCreate, async message => {
    if (message.author.bot) return;
    if (message.content.startsWith(messagePrefix)) {
        //do i have the required exec role?
        // please use role ids instead, im just too lazy to use them rn
        const hasExecRole = message.member?.roles.cache.some(role => role.name === roleName);
        
        const [requestedCommand, ...args] = message.content.slice(messagePrefix.length).trim().split(/\s+/);
        const command = handler.getCommand(requestedCommand?.toLowerCase());
        if(!command) return;
        
        if (message.author.id === "1152050115964567563" || hasExecRole) {
            await command.execute(message, args);        
            /*switch (command?.toLowerCase()) {
                case "ping":
                    message.reply("pong!");
                    break;
                case "meow":
                    message.reply("mraow");
                    break;
                case "time":
                    const currentTime = new Date();
                    message.reply(`the current time where i am hosted is ${currentTime.toLocaleTimeString()}, and the date is ${currentTime.toLocaleDateString()}`);
                    break;
                case "echo":
                    if (args.length > 0) { message.reply(`${args.join(" ")}`) }
                    else message.reply("you didnt send anything, wtf am i supposed to echo!");
                    break;
                case "clear":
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
                    break;
            };*/
        } else {
            message.reply("fucking idiot! you dont get acess cause you're not techy!!!");
        };
    };
});
client.login(theToken);
console.log("i hate myself!");
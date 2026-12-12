import { Client, Events, GatewayIntentBits, MessageActivityType } from 'discord.js';
const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] });
const messagePrefix = "$";
const theToken = Bun.env.token;
if (!theToken) {
    throw new Error("fucking idiot missing token in env! dumbbass!");
}
//genuinely fucking despise coding btw
//this is fucking stupid but im going to try it
const commands = [
    "ping", "meow", "time"
]
client.on(Events.ClientReady, readyClient => {
    console.log(`fuck you, but lolgged in as ${readyClient.user.tag}, aka ${readyClient.user.username}`);
});
client.on(Events.MessageCreate, message => {
    if (message.author != client.user) {
        if (message.content.startsWith(messagePrefix)) {
            if (message.author.id === "1152050115964567563") {
                const rest = message.content.slice(messagePrefix.length);
                if (rest === commands[0]) {
                    message.reply("pong!")
                };
                if (rest === commands[1]) {
                    message.reply("mroaw")
                };
                if (rest === commands[2]) {
                    const currentTime = new Date();
                    message.reply(`the current time where i am hosted is ${currentTime.toLocaleTimeString()}, and the date is ${currentTime.toLocaleDateString()}`);
                };
            }
            else {
                message.reply("fucking idiot! you dont get acess cause you're not techy!!!");
            };
        };
    };
});
client.login(theToken);
console.log("i hate myself!");
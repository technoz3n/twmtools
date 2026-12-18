import { Client, Events, GatewayIntentBits } from "discord.js";
import { CommandHandler } from "./commandHandler";
import { loadConfig } from "./config.ts";
import { loadFilteredTerms } from "./lib/filter.ts";
import { createMessageCreate } from "./events/messageCreate.ts";
import { onMessageDelete } from "./events/messageDelete.ts";
import path from "node:path";

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildModeration,
    ],
});
export const handler = new CommandHandler();

const theToken = Bun.env.token;
if (!theToken) throw new Error("missing token in env!");

await loadConfig();
await loadFilteredTerms();
await handler.loadCommands(path.join(import.meta.dir, "commands"));

client.on(Events.ClientReady, (c) => console.log(`logged in as ${c.user.tag}`));
client.on(Events.MessageCreate, createMessageCreate(handler));
client.on(Events.MessageDelete, onMessageDelete);

client.login(theToken);

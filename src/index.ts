import { Client, Events, GatewayIntentBits, ActivityType } from "discord.js";
import { CommandHandler } from "./commandHandler";
import { loadConfig } from "./config.ts";
import { loadFilteredTerms } from "./lib/filter.ts";
import { createMessageCreate } from "./events/messageCreate.ts";
import { onMessageDelete } from "./events/messageDelete.ts";
import { createInteractionCreate } from "./events/interactionCreate.ts";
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

client.on(Events.ClientReady, async (c) => {
  console.log(`logged in as ${c.user.tag}`);
  c.user.setPresence({
    activities: [
      {
        name: "femboy asmr",
        state: "mmmmph",
        type: ActivityType.Listening,
      },
    ],
  });
  const body = handler.toSlashJSON();
  const hash = String(Bun.hash(JSON.stringify(body)));
  const hashFile = Bun.file(".slash-hash");
  if (!(await hashFile.exists()) || (await hashFile.text()) !== hash) {
    await c.application.commands.set(body);
    await Bun.write(".slash-hash", hash);
    console.log(`registered ${body.length} slash commands`);
  }
});
client.on(Events.InteractionCreate, createInteractionCreate(handler));
client.on(Events.MessageCreate, createMessageCreate(handler));
client.on(Events.MessageDelete, onMessageDelete);

client.login(theToken);

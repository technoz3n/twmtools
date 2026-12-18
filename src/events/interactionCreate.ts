import { MessageFlags, type Interaction } from "discord.js";
import type { CommandHandler } from "../commandHandler.ts";

export function createInteractionCreate(handler: CommandHandler) {
    return async (interaction: Interaction) => {
        if (!interaction.isChatInputCommand()) return;
        const command = handler.getCommand(interaction.commandName);
        if (!command?.executeSlash || !command.public) return;

        try {
            await command.executeSlash(interaction);
        } catch (err) {
            console.error(`slash /${interaction.commandName} failed:`, err);
            const msg = { content: "that command exploded, check the console.", flags: MessageFlags.Ephemeral } as const;
            if (interaction.deferred || interaction.replied) await interaction.followUp(msg).catch(() => {});
            else await interaction.reply(msg).catch(() => {});
        }
    };
}

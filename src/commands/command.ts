import type { ChatInputCommandInteraction, Message, PermissionResolvable, SlashCommandBuilder } from "discord.js";

export interface SlashConfig {
  description?: string;
  options?: (builder: SlashCommandBuilder) => void;
}
export interface CommandOptions {
  readonly name: string;
  readonly description: string;
  readonly aliases?: string[];
  readonly permissions?: PermissionResolvable;
  readonly public?: boolean;
  readonly ownerOnly?: boolean;
  readonly slash?: SlashConfig;
}

export abstract class Command {
  readonly name: string;
  readonly description: string;
  readonly aliases: string[];
  readonly permissions?: PermissionResolvable;
  readonly public: boolean;
  readonly ownerOnly: boolean;
  readonly slash?: SlashConfig;

  constructor(options: CommandOptions) {
    this.name = options.name;
    this.description = options.description;
    this.aliases = options.aliases ?? [];
    this.permissions = options.permissions;
    this.public = options.public ?? false;
    this.ownerOnly = options.ownerOnly ?? false;
    this.slash = options.slash;
  }

  abstract execute(message: Message, args: string[]): Promise<void> | void;
  executeSlash?(interaction: ChatInputCommandInteraction): Promise<void> | void;
}

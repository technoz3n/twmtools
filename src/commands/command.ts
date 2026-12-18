import type { Message, PermissionResolvable } from "discord.js";

export interface CommandOptions {
  readonly name: string;
  readonly description: string;
  readonly aliases?: string[];
  readonly permissions?: PermissionResolvable;
  readonly public?: boolean;
  readonly ownerOnly?: boolean;
}

export abstract class Command {
  readonly name: string;
  readonly description: string;
  readonly aliases: string[];
  readonly permissions?: PermissionResolvable;
  readonly public: boolean;
  readonly ownerOnly: boolean;

  constructor(options: CommandOptions) {
    this.name = options.name;
    this.description = options.description;
    this.aliases = options.aliases ?? [];
    this.permissions = options.permissions;
    this.public = options.public ?? false;
    this.ownerOnly = options.ownerOnly ?? false;
  }

  abstract execute(message: Message, args: string[]): Promise<void> | void;
}

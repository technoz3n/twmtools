import { Message } from "discord.js";

export interface CommandOptions {
    readonly name: string;
    readonly description: string;
}

export abstract class Command {
    readonly name: string;
    readonly description: string;
    constructor(options: CommandOptions) {
        this.name = options.name;
        this.description = options.description
    }
    abstract execute(message: Message, args: string[]): Promise<void> | void;
}
import { Message } from "discord.js";

export interface CommandOptions {
    readonly name: string;
}

export abstract class Command {
    readonly name: string;
    constructor(options: CommandOptions) {
        this.name = options.name;
    }
    abstract execute(message: Message, args: string[]): Promise<void> | void;
}
import type { Attachment, User } from "discord.js";

export interface SnipedMessage {
    author: User;
    content: string;
    attachments: Attachment[];
    time: Date;
}
export const snipeCache = new Map<string, SnipedMessage>();

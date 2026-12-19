import type { Message } from "discord.js";

export function deleteLater(ms: number, ...messages: Message[]) {
    setTimeout(() => {
        for (const m of messages) m.delete().catch(() => {});
    }, ms);
}

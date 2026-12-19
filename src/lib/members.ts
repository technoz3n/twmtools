import type { GuildMember, Message } from "discord.js";

//also accepts <@userId>, a raw id, or an exact username / display name
export async function resolveMember(message: Message<true>, arg?: string): Promise<GuildMember | null> {
    if (!arg) return null;
    const id = arg.match(/^<@!?(\d{17,20})>$/)?.[1] ?? arg.match(/^(\d{17,20})$/)?.[1];
    if (id) return message.guild.members.fetch(id).catch(() => null);

    const q = arg.toLowerCase();
    return (
        message.guild.members.cache.find(
            (m) => m.user.username.toLowerCase() === q || m.displayName.toLowerCase() === q,
        ) ?? null
    );
}

export function hierarchyError(message: Message<true>, target: GuildMember, verb: string): string | null {
    if (target.id === message.author.id) return `you can't ${verb} yourself.`;
    if (target.id === message.client.user.id) return `i can't ${verb} myself.`;
    const isServerOwner = message.author.id === message.guild.ownerId;
    if (!isServerOwner && target.roles.highest.position >= message.member!.roles.highest.position) {
        return `you can't ${verb} someone with an equal or higher role.`;
    }
    if (target.roles.highest.position >= message.guild.members.me!.roles.highest.position) {
        return `i can't ${verb} someone with an equal or higher role than me.`;
    }
    return null;
}

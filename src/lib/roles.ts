import type { Guild } from "discord.js";

export async function getOrCreateRole(guild: Guild, name: string, reason: string) {
    const existing = guild.roles.cache.find((r) => r.name === name);
    if (existing) return existing;
    return guild.roles.create({
        name,
        reason,
        permissions: [],
        position: Math.max(1, guild.members.me!.roles.highest.position - 1),
    });
}

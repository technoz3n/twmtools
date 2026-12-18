const configFile = "server_config.json";

export interface GuildConfig {
    banRoleID: string | null;
    jailChannelID: string | null;
    autoBanChannelID: string | null;
    autoMuteChannelID: string | null;
    logChannelID: string | null;
    quarrantineRoleName: string | null;
    silencedRoleName: string;
    noChannelsRoleName: string | null;
    protectedRoleName: string;
    aiBanned: string[];
}

const defaults = (): GuildConfig => ({
    banRoleID: null,
    jailChannelID: null,
    autoBanChannelID: null,
    autoMuteChannelID: null,
    logChannelID: null,
    quarrantineRoleName: null,
    silencedRoleName: "silenced",
    noChannelsRoleName: null,
    protectedRoleName: "the host",
    aiBanned: [],
});

let store: Record<string, GuildConfig> = {};

export async function loadConfig() {
    const file = Bun.file(configFile);
    if (!(await file.exists())) return;
    const raw = (await file.text()).replace(/(:\s*)(\d{16,})/g, '$1"$2"');
    try {
        store = JSON.parse(raw);
    } catch {
        console.error(`couldn't parse ${configFile}, starting empty`);
    }
}

export async function saveConfig() {
    await Bun.write(configFile, JSON.stringify(store, null, 2));
}

export function getGuildConfig(guildId: string): GuildConfig {
    store[guildId] = { ...defaults(), ...store[guildId] };
    return store[guildId]!;
}

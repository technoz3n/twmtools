import { EmbedBuilder, type Message } from "discord.js";
import { Command } from "./command.ts";

const gameName = "Shell Shockers";

interface TwitchStream {
    user_name: string;
    user_login: string;
    title: string;
    viewer_count: number;
}

let token: { value: string; expiresAt: number } | null = null;

async function getToken(clientId: string, clientSecret: string): Promise<string | null> {
    if (token && Date.now() < token.expiresAt) return token.value;

    const res = await fetch("https://id.twitch.tv/oauth2/token", {
        method: "POST",
        body: new URLSearchParams({ client_id: clientId, client_secret: clientSecret, grant_type: "client_credentials" }),
    });
    if (!res.ok) return null;

    const data = (await res.json()) as { access_token?: string; expires_in?: number };
    if (!data.access_token) return null;
    token = { value: data.access_token, expiresAt: Date.now() + ((data.expires_in ?? 3600) - 300) * 1000 };
    return token.value;
}

async function helix<T>(path: string, params: Record<string, string>, clientId: string, tok: string): Promise<T[]> {
    const url = new URL(`https://api.twitch.tv/helix/${path}`);
    for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);

    const res = await fetch(url, { headers: { "Client-Id": clientId, Authorization: `Bearer ${tok}` } });
    if (res.status === 401) token = null;
    if (!res.ok) throw new Error(`twitch ${path} returned ${res.status}`);
    return ((await res.json()) as { data: T[] }).data;
}

export default class Twitch extends Command {
    constructor() {
        super({
            name: "twitch",
            description: "shows live twitch streamers playing shell shockers",
            public: true,
        });
    }

    async execute(message: Message) {
        const clientId = Bun.env.twitchClientID;
        const clientSecret = Bun.env.twitchClientSecret;
        if (!clientId || !clientSecret) {
            await message.reply("twitch isn't configured (missing twitchClientID / twitchClientSecret).");
            return;
        }

        const status = await message.reply("fetching live shell shockers streams...");

        const tok = await getToken(clientId, clientSecret);
        if (!tok) {
            await status.edit("could not get twitch token.");
            return;
        }

        const games = await helix<{ id: string }>("games", { name: gameName }, clientId, tok);
        const game = games[0];
        if (!game) {
            await status.edit("could not find the shell shockers category.");
            return;
        }

        const streams = await helix<TwitchStream>("streams", { game_id: game.id, first: "20" }, clientId, tok);
        if (!streams.length) {
            await status.edit("no one is streaming shell shockers right now. check later");
            return;
        }

        const embed = new EmbedBuilder().setColor(0x9147ff).setTitle("live shell shockers streams i found:");
        for (const s of streams) {
            const title = s.title.replace(/[\[\]]/g, "").slice(0, 200) || "(no title)";
            embed.addFields({
                name: `${s.user_name} (${s.viewer_count} viewers)`,
                value: `[${title}](https://twitch.tv/${s.user_login})`,
            });
        }
        await status.edit({ content: "found streams!", embeds: [embed] });
    }
}

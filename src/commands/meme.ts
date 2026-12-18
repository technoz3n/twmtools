import { AttachmentBuilder, type Message } from "discord.js";
import { Command } from "./command.ts";

const githubUser = "technoz3n";
const githubRepo = "memes";
const apiUrl = `https://api.github.com/repos/${githubUser}/${githubRepo}/contents`;
const extensions = [".mp4", ".mov", ".webm", ".gif"];
const maxUpload = 9 * 1024 * 1024; // stay under discord's default upload limit
const cacheMs = 10 * 60_000;

interface RepoFile {
    name: string;
    type: string;
    size: number;
    download_url: string | null;
}

let cache: { at: number; files: RepoFile[] } | null = null;

async function getMemes(): Promise<RepoFile[]> {
    if (cache && Date.now() - cache.at < cacheMs) return cache.files;

    const res = await fetch(apiUrl, {
        headers: { Accept: "application/vnd.github+json", "User-Agent": "twmtools" },
    });
    if (!res.ok) throw new Error(`github api returned ${res.status}`);

    const all = (await res.json()) as RepoFile[];
    const files = all.filter(
        (f) => f.type === "file" && f.download_url && extensions.some((e) => f.name.toLowerCase().endsWith(e)),
    );
    cache = { at: Date.now(), files };
    return files;
}

export default class Meme extends Command {
    constructor() {
        super({
            name: "meme",
            description: "sends a random meme from the github repo",
            public: true,
        });
    }

    async execute(message: Message) {
        const files = await getMemes();
        if (!files.length) {
            await message.reply("i couldn't find any meme files in the repository!");
            return;
        }

        const meme = files[Math.floor(Math.random() * files.length)]!;
        if (meme.size > maxUpload) {
            await message.reply(meme.download_url!); // ts too big to attach, so we link it instead
            return;
        }

        const res = await fetch(meme.download_url!);
        if (!res.ok) throw new Error(`meme download failed: ${res.status}`);
        const buffer = Buffer.from(await res.arrayBuffer());
        await message.reply({ files: [new AttachmentBuilder(buffer, { name: meme.name })] });
    }
}

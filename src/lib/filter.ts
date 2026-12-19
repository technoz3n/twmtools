export let filteredTerms: string[] = [];

export async function loadFilteredTerms(path = "profanity_filter.txt") {
    const file = Bun.file(path);
    if (!(await file.exists())) {
        console.warn(`${path} not found, profanity filter list is empty`);
        filteredTerms = [];
        return;
    }
    filteredTerms = (await file.text())
        .split(/\r?\n/)
        .map((l) => l.trim().toLowerCase())
        .filter(Boolean);
    console.log(`loaded ${filteredTerms.length} filtered terms`);
}

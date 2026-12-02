/*
 * The log — links, notes and photos worth keeping. Newest first is automatic;
 * add items in any order. Save, then publish (bash scripts/publish.sh).
 *
 *   { date: "2026-12-01", url: "https://…", title: "Title", source: "Site", note: "why it's interesting" }   a link
 *   { date: "2026-12-01", text: "A short note. Line breaks are kept." }                                       a note
 *   { date: "2026-12-01", image: "assets/photos/name.jpg", alt: "What it shows", text: "caption", url: "https://…" }   a photo (caption and link optional)
 *
 * date is YYYY-MM-DD. Photos are served as-is: keep them ~1600 px wide and under ~400 KB.
 */
window.NEBNET_FEED = [
  {
    date: "2026-12-01",
    url: "https://github.com/herdrdev/herdr",
    title: "herdr — the runtime your coding agents live on",
    source: "github.com/herdrdev",
    note: "A Rust terminal multiplexer that owns the terminals of Claude Code, Codex, Cursor, OpenCode and friends: agents keep running when you detach, every pane shows working, blocked or idle, and agents drive it through a CLI and socket API. One binary, no Electron.",
  },
  {
    date: "2026-12-01",
    url: "https://aws.amazon.com/blogs/aws/introducing-amazon-nova-forge-build-your-own-frontier-models-using-nova/",
    title: "Amazon Nova Forge — build your own frontier models using Nova",
    source: "AWS News Blog",
    note: "A service to train your own frontier model from early Nova checkpoints, blending your datasets with Amazon Nova-curated training data, hosted on AWS. Announced at re:Invent 2025 alongside Nova 2 Lite, the fast reasoning model AWS pairs with it.",
  },
];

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
window.NEBNET_FEED = [];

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
    date: "2026-12-04",
    url: "https://huggingface.co/Qwen/Qwen4-35B-A3B",
    title: "Qwen4-35B-A3B — a million tokens of context",
    source: "huggingface.co/Qwen",
    note: "Would a coding agent do better with the whole repository or just the files it needs? Qwen4’s million-token window makes that comparison possible. It activates 3B of its 35B parameters per token and runs in llama.cpp, vLLM, SGLang and Ollama.",
  },
  {
    date: "2026-12-04",
    url: "https://unsloth.ai/docs/models/qwen4",
    title: "How to run Qwen4-35B-A3B locally",
    source: "unsloth.ai",
    note: "Which version fits a 24 GB machine? Unsloth suggests starting with UD-IQ4_XS and keeping the 20B embedding table on an SSD. The guide compares memory use from 10–11 GB at 1-bit to 41 GB at 8-bit.",
  },
  {
    date: "2026-12-02",
    url: "https://github.com/antirez/ds4/tree/ergo",
    title: "DwarfStar — running Amazon Ergo locally",
    source: "github.com/antirez",
    note: "To try Ergo without a hosted endpoint, use DwarfStar’s ergo branch. Its download script fetches the published GGUF model. The engine supports Metal, CUDA and ROCm.",
  },
  {
    date: "2026-12-01",
    url: "https://github.com/herdrdev/herdr",
    title: "herdr — keep coding agents running between terminal sessions",
    source: "github.com/herdrdev",
    note: "Close the terminal, come back later and see which agent needs input. This Rust terminal multiplexer keeps sessions alive and labels each pane as working, blocked or idle.",
  },
  {
    date: "2026-12-01",
    url: "https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-ergo-open-weight-foundation-model-amazon-bedrock/",
    title: "Amazon Ergo — open weights for coding tasks",
    source: "AWS What's New",
    note: "The same debugging task could run locally and on Bedrock. Amazon publishes the weights for Ergo, so you can compare the two setups without changing models.",
  },
];

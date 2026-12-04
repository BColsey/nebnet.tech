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
    title: "Qwen4-35B-A3B — 35B parameters, 3B active, a million-token context, Apache-2.0",
    source: "huggingface.co/Qwen",
    note: "The open Qwen4 architecture in a small package: a Gated DeltaNet and sparse-attention hybrid with a 20B n-gram embedding table and a multi-token-prediction head, giving a native 1M-token context with a small KV cache. Built for long-horizon agentic work and more concise reasoning, and it already runs in llama.cpp, vLLM, SGLang and Ollama.",
  },
  {
    date: "2026-12-04",
    url: "https://unsloth.ai/docs/models/qwen4",
    title: "Unsloth — running Qwen4-35B-A3B locally, from 10 GB to 41 GB of memory",
    source: "unsloth.ai",
    note: "The practical companion to the weights above: Dynamic v3.1 GGUFs (plus MLX and NVFP4) with a memory table from 1-bit at 10–11 GB to 8-bit at 41 GB, UD-IQ4_XS as the starting point for 24 GB machines, the 20B engram parked on SSD, and the sampling settings for thinking versus non-thinking. Unsloth rates it the strongest model under 50B, at 61.8 on DeepSWE v1.1.",
  },
  {
    date: "2026-12-02",
    url: "https://github.com/antirez/ds4/tree/ergo",
    title: "DwarfStar (antirez/ds4) — the branch that runs Amazon Ergo locally",
    source: "github.com/antirez",
    note: "antirez's deliberately narrow local inference engine for a handful of open-weight models — DeepSeek V4 Flash and PRO, GLM 5.3, Qwen3.8 Flash Next — on Metal, CUDA and ROCm. The ergo branch adds Amazon Ergo and fetches the published GGUF with the standard model script.",
  },
  {
    date: "2026-12-01",
    url: "https://github.com/herdrdev/herdr",
    title: "herdr — the runtime your coding agents live on",
    source: "github.com/herdrdev",
    note: "A Rust terminal multiplexer that owns the terminals of Claude Code, Codex, Cursor, OpenCode and friends: agents keep running when you detach, every pane shows working, blocked or idle, and agents drive it through a CLI and socket API. One binary, no Electron.",
  },
  {
    date: "2026-12-01",
    url: "https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-ergo-open-weight-foundation-model-amazon-bedrock/",
    title: "Amazon Ergo — an open-weight model for software engineering and agentic AI",
    source: "AWS What's New",
    note: "Launched 30 Nov 2026 and on Bedrock from 1 Dec: open weights, built for writing features, debugging and modernizing code, and multistep agent workflows, with fast responses and a low cost per task. Fine-tune it on SageMaker AI with your own data and deploy it wherever you want.",
  },
];

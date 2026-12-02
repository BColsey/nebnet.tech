/*
 * Your projects — the only file you need to edit to add one.
 * Copy a block, change the text, save. Order here = order on the page.
 *
 *   name         required
 *   tagline      one line: what it is. Shown under the name.
 *   description  two or three sentences (optional — leave out for a teaser)
 *   year         number, optional
 *   status       "live" | "building" | "experiment" | "archived", optional
 *   tags         short labels — they also become the filter buttons, optional
 *   links        [{ label, url }] e.g. Visit, Code, Docs, Write-up, optional
 *   page         path to a project page — the title links to it and a "Read more" link is added
 *   mark         "nebnet" (default), "bd" (BD Code cat), "keyhole" (the door in Keyhole's palette) or "folding" (Space Folding's folded sheet, violet)
 *   image        path or URL to a screenshot; leave out to use a living-mark tile
 *
 * A teaser is just an entry with only name + tagline + status: it reveals the
 * project exists and nothing more until you add the rest.
 */
window.NEBNET_PROJECTS = [
  {
    name: "BD Code",
    tagline: "One workspace for every coding agent.",
    description: "Runs Codex, Claude Code, OpenCode, Cursor, Grok, Antigravity, Pi and other agents, each in its own worktree, and gives you one place to review their work. Nothing reports home, and a markdown file compiles into a plugin. An unofficial fork of M3 Code, which forks T3 Code.",
    status: "building",
    page: "bd-code.html",
    mark: "bd",
    links: [{ label: "Code", url: "https://github.com/BColsey/bd-code" }],
  },
  {
    name: "fifi",
    tagline: "LLM inference in Rust, on Apple Silicon and NVIDIA GPUs.",
    description: "An LLM inference engine written in Rust that runs models on Apple Silicon through MLX and Metal, and on NVIDIA GPUs through CUDA. Its server, enginesrv, speaks the OpenAI chat completions API and the Anthropic Messages API, with streaming and tool calls, and one process can host several models. It serves Qwen3.6-35B-A3B on both backends, Flint on Apple Silicon and Nemotron 3.5 Super on CUDA.",
    status: "live",
    links: [
      { label: "Code", url: "https://github.com/BColsey/fifi" },
      { label: "Docs", url: "https://github.com/BColsey/fifi/tree/main/doc" },
    ],
  },
  {
    name: "Keyhole",
    tagline: "In the works.",
    status: "building",
    mark: "keyhole",
  },
  {
    name: "Custom coding models for Go",
    tagline: "In training.",
    status: "building",
  },
  {
    name: "Space Folding",
    tagline: "The local-first context-engineering engine for coding agents.",
    description: "Spacefolding is a local-first context engine that indexes a repository and returns prompt-ready files, symbols, and snippets through CLI, MCP, and an optional web inspector. Before an agent edits, it ranks the files, symbols, and snippets most likely to matter for the task, then returns a prompt-sized bundle the agent can read immediately. It is also a realism-gated evaluation harness for agent-context claims.",
    status: "building",
    mark: "folding",
    links: [{ label: "Code", url: "https://github.com/BColsey/spacefolding" }],
  },
];

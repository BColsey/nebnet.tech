/*
 * Your projects — the only file you need to edit to add one.
 * Copy a block, change the text, save. Order here = order on the page.
 *
 *   name         required
 *   tagline      one line: what it is. Shown under the name.
 *   description  a short explanation (optional — leave out for a teaser)
 *   year         number, optional
 *   status       "live" | "building" | "experiment" | "archived", optional
 *   tags         short labels — they also become the filter buttons, optional
 *   links        [{ label, url }] e.g. Visit, Code, Docs, Write-up, optional
 *   page         path to a project page — the title links to it and an "Explore [name]" link is added
 *   mark         "nebnet" (default), "bd" (BD Code cat), "keyhole" (the amber keyhole) or "folding" (Space Folding's folded sheet, violet)
 *   credit       source of a related project; replaces the Nebnet mark
 *   image        path or URL to a screenshot; leave out to use a living-mark tile
 *
 * A teaser is just an entry with only name + tagline + status: it reveals the
 * project exists and nothing more until you add the rest.
 */
window.NEBNET_PROJECTS = [
  {
    name: "BD Code",
    tagline: "One workspace for coding agents.",
    description: "Run each agent in its own Git worktree and review the changes in one place. An unofficial fork of M3 Code, itself a fork of T3 Code.",
    status: "building",
    page: "bd-code.html",
    mark: "bd",
    links: [{ label: "Source", url: "https://github.com/BColsey/bd-code" }],
  },
  {
    name: "Space Folding",
    tagline: "Give your agent the right files first.",
    description: "Search a local repository for the files, symbols and snippets that matter to a task. Send the results to your agent through the CLI or MCP. In a controlled offline benchmark, at a budget of 1,024 estimated tokens it returned the complete function or method in 798 of 1,371 exact-name lookups, up from 348. That measures context coverage only.",
    status: "building",
    mark: "folding",
    links: [
      { label: "View Space Folding source", url: "https://github.com/BColsey/spacefolding" },
      { label: "Space Folding benchmark", url: "https://github.com/BColsey/spacefolding/blob/e53da2318abc273aee1091e9d999e086f078bfd2/benchmarks/PACK-COVERAGE.md#direct-name-lookups" },
    ],
  },
  {
    name: "fifi",
    credit: "zbrdc/fifi",
    tagline: "Run language models on Apple Silicon and NVIDIA GPUs.",
    description: "This Rust inference server accepts both OpenAI and Anthropic API requests.",
    status: "live",
    links: [
      { label: "Read fifi docs", url: "https://github.com/zbrdc/fifi/tree/main/doc" },
      { label: "Source", url: "https://github.com/zbrdc/fifi" },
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
];

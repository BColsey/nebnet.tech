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
 *   mark         "nebnet" (default), "bd" (BD Code cat) or "keyhole" (the door in Keyhole's palette)
 *   image        path or URL to a screenshot; leave out to use a living-mark tile
 *
 * A teaser is just an entry with only name + tagline + status: it reveals the
 * project exists and nothing more until you add the rest.
 */
window.NEBNET_PROJECTS = [
  {
    name: "BD Code",
    tagline: "A tool by Nebnet — in the works.",
    status: "building",
    page: "bd-code.html",
    mark: "bd",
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
    tagline: "In the works.",
    status: "building",
  },
];

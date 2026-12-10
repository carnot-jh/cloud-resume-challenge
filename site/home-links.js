// Resolve production routes back to files for direct local previews.
if (window.location.protocol === "file:") {
  for (const link of document.querySelectorAll('a[href^="/"]')) {
    const href = link.getAttribute("href");
    if (href.startsWith("//")) continue;
    const [, path, suffix] = href.match(/^([^?#]*)(.*)$/);
    let filename = path === "/" ? "index.html" : path.slice(1);
    if (filename === "meetup") filename = "meteor-night.html";
    else if (!filename.split("/").pop().includes(".")) filename += ".html";
    link.setAttribute("href", filename + suffix);
  }
}

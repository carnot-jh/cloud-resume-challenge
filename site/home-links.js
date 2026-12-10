// Keep direct file previews usable while production links use the site root.
if (window.location.protocol === "file:") {
  for (const link of document.querySelectorAll('a[href^="/"]')) {
    const href = link.getAttribute("href");
    if (href === "/" || href.startsWith("/?") || href.startsWith("/#")) {
      link.setAttribute("href", "index.html" + href.slice(1));
    }
  }
}

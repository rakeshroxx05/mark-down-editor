const input = document.getElementById("markdownInput");
const preview = document.getElementById("preview");

input.addEventListener("input", renderMarkdown);

function renderMarkdown() {
  let text = input.value;

  let html = text
    .replace(/^### (.*$)/gim, "<h3>$1</h3>")
    .replace(/^## (.*$)/gim, "<h2>$1</h2>")
    .replace(/^# (.*$)/gim, "<h1>$1</h1>")
    .replace(/\*\*(.*?)\*\*/gim, "<b>$1</b>")
    .replace(/\*(.*?)\*/gim, "<i>$1</i>")
    .replace(/`(.*?)`/gim, "<code>$1</code>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/gim, "<a href='$2' target='_blank'>$1</a>")
    .replace(/^- (.*)/gim, "<li>$1</li>")
    .replace(/\n/g, "<br>");

  preview.innerHTML = html;
}

function addText(text) {
  input.value += "\n" + text;
  renderMarkdown();
}

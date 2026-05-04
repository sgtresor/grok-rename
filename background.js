function randomId(length = 6) {
  return Math.random().toString(36).slice(2, 2 + length);
}

function getPrefix(url) {
  if (!url) return null;
  const src = url.startsWith("blob:") ? url.slice(5) : url;
  try {
    const hostname = new URL(src).hostname.replace("www.", "");
    if (hostname === "grok.com" || hostname.endsWith(".grok.com")) return "grok";
    if (hostname === "x.com" || hostname.endsWith(".x.com")) return "x";
    if (hostname === "twitter.com" || hostname.endsWith(".twitter.com")) return "x";
    if (hostname === "pbs.twimg.com" || hostname === "ton.twimg.com") return "x";
  } catch {}
  return null;
}

chrome.downloads.onDeterminingFilename.addListener((item, suggest) => {
  const prefix = getPrefix(item.referrer) || getPrefix(item.url);
  if (!prefix) {
    suggest();
    return;
  }

  const ext = item.filename.split(".").pop() || "jpg";
  suggest({ filename: `${prefix}_${randomId()}.${ext}` });
  return true;
});

export function getEmbedUrl(url) {
  try {
    const videoId = new URL(url).searchParams.get("v");
    return `https://www.youtube.com/embed/${videoId}`;
  } catch {
    return url;
  }
}
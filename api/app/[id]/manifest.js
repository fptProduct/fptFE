export default function handler(req, res) {
  if (req.method !== "GET") {
    res.status(405).end();
    return;
  }
  const appId = req.query.id;
  if (!appId) {
    res.status(400).json({ error: "Missing app id" });
    return;
  }
  const body = {
    id: `/pwa-${appId}`,
    name: `My PWA ${appId}`,
    short_name: `App${appId}`,
    start_url: `/info/${appId}/`,
    scope: `/info/${appId}/`,
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#111111",
  };
  res.setHeader("Content-Type", "application/manifest+json");
  res.setHeader("Cache-Control", "public, max-age=3600");
  res.status(200).json(body);
}

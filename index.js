export default function handler(req, res) {
  const { u } = req.query;
  if (!u) {
    return res.status(400).send("No URL provided");
  }
  const target = u.replace(/^https?:\/\//, '');
  res.writeHead(302, { Location: 'vlc://' + target });
  res.end();
}

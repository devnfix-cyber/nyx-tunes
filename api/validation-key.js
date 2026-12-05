// Serves Pi domain validation key per project host (one repo, two Vercel projects).
// The key is public by Pi's design: Pi fetches it over HTTPS to prove domain ownership.
export default async function handler(req, res) {
  const host = (req.headers.host || '').toLowerCase();
  const key = host.includes('testnet')
    ? '2b581b6603c03ee8a0d411b4f2dac92213344e0ed698d8c4e606354256855e96b2ad6e1d3700e229708ee3d83178180648470d679fe9f7720d96098054981925'
    : 'cc6d395939a31c4feb2f0e828d59d2c583b845b5c29551815d8408a3dea7aaa97cefe066ed3ee97b0bb19306552336ed201f3159860575697b0611df9ada2f13';
  res.setHeader('Content-Type', 'text/plain');
  return res.status(200).send(key);
}

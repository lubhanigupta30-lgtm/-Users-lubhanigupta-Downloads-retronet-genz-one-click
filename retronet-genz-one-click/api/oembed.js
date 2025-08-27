const fetch = require('node-fetch');
module.exports = async (req,res) => {
  const { url } = req.query;
  if(!url) return res.status(400).json({error:'missing url'});
  const r = await fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`);
  const j = await r.json();
  res.json(j);
};
const fetch = require('node-fetch');
module.exports = async (req,res) => {
  const { q='', limit=12, trending } = req.query;
  const key = process.env.GIPHY_KEY;
  let url;
  if(trending==='1') url = `https://api.giphy.com/v1/gifs/trending?api_key=${key}&limit=${limit}`;
  else url = `https://api.giphy.com/v1/gifs/search?api_key=${key}&q=${encodeURIComponent(q)}&limit=${limit}`;
  const r = await fetch(url);
  const j = await r.json();
  res.status(200).json(j);
};
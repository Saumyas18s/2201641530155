const response = await fetch("https://api.tinyurl.com/create", {
  method: "POST",
  headers: {
    "Authorization": `Bearer ${process.env.TINYURL_API_KEY}`, // ✅ from .env
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    url,
    domain: "tinyurl.com",
  }),
});

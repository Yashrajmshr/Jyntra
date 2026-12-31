async function extract(name, url) {
  const res = await fetch(url);
  const html = await res.text();
  const text = html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
  const links = [...new Set([...html.matchAll(/href=["'](https?:\/\/[^"']+|mailto:[^"']+)["']/gi)].map((m) => m[1]))]
    .filter((l) => !l.includes('fonts.googleapis') && !l.includes('fonts.gstatic'));
  console.log(`\n==================== ${name} ====================`);
  console.log(text.slice(0, 2600));
  console.log('\nLINKS:', links.join(' | '));
}

(async () => {
  await extract('CHANDRAKANT VERMA', 'https://portfolio-chandrakant-verma.onrender.com/');
  await extract('SUDHANSHU VERMA', 'https://sudhanshu-portfolio1.onrender.com/');
})();

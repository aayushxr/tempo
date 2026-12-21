// Tells Bing and the other IndexNow search engines (which feed ChatGPT search and Copilot) that the public pages
// changed, so they recrawl them soon instead of whenever they next pass by. Run after a deploy that changes copy:
//   node scripts/indexnow.mjs
// The key is public on purpose: it is served at /96e6b8650727f1ef46f088de7d9b3ca2.txt to prove the site is ours.
const KEY = "96e6b8650727f1ef46f088de7d9b3ca2";
const HOST = "www.natour.tech";
const PATHS = ["", "/food-temperature-rules", "/privacy"];
const urlList = PATHS.flatMap((path) => [`https://${HOST}${path}`, `https://${HOST}/ar${path}`]);

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(response.status, response.statusText, urlList.length, "addresses");
if (!response.ok && response.status !== 202) process.exit(1);

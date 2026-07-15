const https = require('https');

const urls = [
  "https://images.unsplash.com/photo-1510798831971-661eb04b3739",
  "https://images.unsplash.com/photo-1587595431973-160d0d94add1",
  "https://images.unsplash.com/photo-1525625293386-3f8f99389dba",
  "https://images.unsplash.com/photo-1501339847301-ac426a4a7cbb",
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24",
  "https://images.unsplash.com/photo-1447752809965-012b1d556338",
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
  "https://images.unsplash.com/photo-1498804103079-a6351b050096"
];

async function checkUrl(url) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      resolve({ url, status: res.statusCode });
    }).on('error', (e) => {
      resolve({ url, status: 0, error: e.message });
    });
  });
}

async function main() {
  for (const url of urls) {
    const res = await checkUrl(url);
    console.log(`[${res.status}] ${res.url}`);
  }
}

main();

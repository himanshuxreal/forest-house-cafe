const https = require('https');

const urls = [
  "https://images.unsplash.com/photo-1542718337-33d7bfa5d70e?w=2400&q=90",
  "https://images.unsplash.com/photo-1512568400610-62da28bc8a13?w=2400&q=90",
  "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=1600&q=90",
  "https://images.unsplash.com/photo-1510444589926-2580a82f3fb8?w=1200&q=90",
  "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=1000&q=90",
  "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=1000&q=90",
  "https://images.unsplash.com/photo-1536514498073-50e69d39c6cf?w=1000&q=90",
  "https://images.unsplash.com/photo-1502120464871-3323086eb028?w=2000&q=90",
  "https://images.unsplash.com/photo-1478144592103-25e218a04891?w=1200&q=90",
  "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=1600&q=90",
  "https://images.unsplash.com/photo-1445543949571-ffc3e0e2f55e?w=1200&q=90",
  "https://images.unsplash.com/photo-1550966871-3ed3cdb51f3a?w=1200&q=90",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80",
  "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1600&q=90"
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

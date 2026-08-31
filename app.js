const http = require("http");

// INTENTIONAL TEST ISSUE — ASB-01: hardcoded secret
const API_KEY = "sk_test_SHIELDOPS_DEMO_123456789";

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ message: "ShieldOps 3-fail demo" }));
});

server.listen(3000);

const http = require("http");
const { startPayment } = require("./payments");

const server = http.createServer((req, res) => {
  if (req.method === "POST" && req.url === "/payments") {
    const result = startPayment({ amount: 100, currency: "TRY" });
    res.writeHead(201, { "Content-Type": "application/json" });
    res.end(JSON.stringify(result));
    return;
  }
  res.writeHead(404).end();
});

server.listen(3000, () => console.log("payments-service :3000"));
// health endpoint eklendi
console.log('v2');

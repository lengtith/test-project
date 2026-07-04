import express from "express";
import next from "next";

const port = 3000;
const dev = process.env.NODE_ENV !== "production";
const nextApp = next({ dev });
const handle = nextApp.getRequestHandler();

async function startServer() {
  await nextApp.prepare();
  const app = express();

  // Delegate all requests to the Next.js request handler
  app.all("*", (req, res) => {
    return handle(req, res);
  });

  app.listen(port, "0.0.0.0", () => {
    console.log(`> Next.js Server running on http://localhost:${port}`);
  });
}

startServer().catch((err) => {
  console.error("Error starting server:", err);
  process.exit(1);
});

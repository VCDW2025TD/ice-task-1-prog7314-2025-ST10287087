import "dotenv/config";
import http from "http";
import serverApp from "./app.js";
import { initDatabase } from "./config/db.js";

const PORT = process.env.PORT || 8080;

const launchServer = async () => {
  try {
    await initDatabase(process.env.MONGODB_URI);

    const httpServer = http.createServer(serverApp);
    httpServer.listen(PORT, () =>
      console.log(`🚀 Server is running on port ${PORT}`)
    );
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
};

launchServer();

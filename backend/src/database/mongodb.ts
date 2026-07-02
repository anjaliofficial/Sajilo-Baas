import dns from "node:dns";
import mongoose from "mongoose";
import { MONGODB_URI } from "../config/index";

function configureMongoDnsServers() {
  if (!MONGODB_URI.startsWith("mongodb+srv://")) {
    return;
  }

  const configuredServers = process.env.MONGODB_DNS_SERVERS?.split(",")
    .map((server) => server.trim())
    .filter(Boolean);

  dns.setServers(
    configuredServers?.length ? configuredServers : ["1.1.1.1", "8.8.8.8"],
  );
}

export async function connectToDatabase() {
  try {
    configureMongoDnsServers();

    console.log("====================================");
    console.log("MongoDB URI:", MONGODB_URI);
    console.log("====================================");

    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 10000,
      connectTimeoutMS: 10000,
    });

    console.log("✅ Connected to MongoDB successfully.");
  } catch (error) {
    console.error("❌ Error connecting to MongoDB:");
    console.error(error);
    process.exit(1);
  }
}
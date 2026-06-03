import dotenv from "dotenv";
dotenv.config();

export const PORT: number = process.env.PORT ? Number(process.env.PORT) : 5050;
const mongoUri = process.env.MONGODB_URI?.trim();
if (!mongoUri) {
  throw new Error("Missing required environment variable: MONGODB_URI");
}

export const MONGODB_URI: string = mongoUri;
export const JWT_SECRET: string = process.env.JWT_SECRET || "mero_secret";
export const FIREBASE_SERVICE_ACCOUNT_PATH: string =
  process.env.FIREBASE_SERVICE_ACCOUNT_PATH || "";
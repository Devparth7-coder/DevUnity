import mongoose from "mongoose";

let connectionPromise: Promise<typeof mongoose> | null = null;

export interface DatabaseConnectionOptions {
  uri: string;
  appName?: string;
}

export function connectDatabase(options: DatabaseConnectionOptions): Promise<typeof mongoose> {
  if (!connectionPromise) {
    connectionPromise = mongoose.connect(options.uri, {
      appName: options.appName ?? "devunity-platform",
      autoIndex: process.env.NODE_ENV !== "production",
      serverSelectionTimeoutMS: 8000,
    });
  }

  return connectionPromise;
}

export async function disconnectDatabase(): Promise<void> {
  await mongoose.disconnect();
  connectionPromise = null;
}

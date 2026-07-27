import mongoose from "mongoose";

/**
 * Cached Mongoose connection for Next.js.
 *
 * In development Next.js hot-reloads modules, which would otherwise open a new
 * database connection on every change and exhaust the connection pool. We cache
 * the connection promise on the global object so it survives reloads.
 */
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/dishacloud";

type MongooseCache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

declare global {
  // eslint-disable-next-line no-var
  var _mongoose: MongooseCache | undefined;
}

const cached: MongooseCache = global._mongoose || { conn: null, promise: null };
global._mongoose = cached;

export async function dbConnect(): Promise<typeof mongoose> {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (err) {
    cached.promise = null;
    throw err;
  }

  return cached.conn;
}

import "dotenv/config";
import { parseRuntimeEnv } from "@devunity/config";

let cachedEnv: ReturnType<typeof parseRuntimeEnv> | null = null;

export function getEnv() {
  if (!cachedEnv) {
    cachedEnv = parseRuntimeEnv(process.env);
  }

  return cachedEnv;
}

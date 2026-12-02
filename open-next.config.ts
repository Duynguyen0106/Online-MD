import { defineCloudflareConfig } from "@opennextjs/cloudflare";

/**
 * OpenNext → Cloudflare Workers adapter config.
 * Incremental cache can be wired to R2 later; demo mode uses in-memory state.
 */
export default defineCloudflareConfig({});

// Vercel serverless function — mounts the same Express app used locally.
// Vercel routes /api/* requests here automatically.
import app from "../server/app.js";

export default app;

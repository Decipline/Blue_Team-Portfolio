// Local dev/prod server — thin wrapper around server/app.js.
// For Vercel deployment the same app is exported by api/index.js.
import app from "./app.js";

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Portfolio server listening on http://localhost:${PORT}`);
  console.log(`LLM integration: ${process.env.LLM_API_KEY ? "enabled" : "disabled (using knowledge-base fallback)"}`);
});

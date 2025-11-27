import app from "./app.js";

const PORT = process.env.PORT || 5000;

// Run server only on local machine (NOT on Vercel)
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

export default app;

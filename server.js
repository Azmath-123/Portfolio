import express from 'express';
import path from 'path';

const app = express();
const port = Number(process.env.PORT || 3000);

const distPath = path.join(process.cwd(), 'dist');

app.use(express.static(distPath));

// SPA fallback for all unmatched routes
app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(port, () => {
  console.log(`Server started on http://localhost:${port}`);
});

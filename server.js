// server.js
import express from 'express';
import "dotenv/config"
import cors from 'cors';

// Routes
import routers from './src/routes/index.js';

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(routers);

app.listen(port, () => {
     console.log(`Server is running on port ${port}`);
});

export default app;

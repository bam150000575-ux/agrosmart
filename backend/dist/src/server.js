import express from 'express';
import cors from 'cors';
import { ENV } from './config/env.js';
import routes from './routes/index.js';
import { errorHandler } from './middlewares/errorHandler.js';
const app = express();
// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Health Check API
app.get('/api/v1/health', (req, res) => {
    res.json({
        status: 'online',
        system: 'AgroSmart Full-Stack Clean Architecture API',
        version: '2.0.0',
        timestamp: new Date().toISOString(),
    });
});
// API Routes
app.use('/api/v1', routes);
// Global Error Handler
app.use(errorHandler);
app.listen(ENV.PORT, () => {
    console.log(`🚀 AgroSmart Backend running on http://localhost:${ENV.PORT}`);
});

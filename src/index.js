const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        app: 'telederm-patient-portal-nodejs-express-v2026-b51',
        category: 'Tele-Dermatology Patient Portal & EHR',
        tech: 'JavaScript / Node.js Express & WebSockets',
        status: 'OPERATIONAL',
        timestamp: new Date().toISOString()
    });
});

app.listen(PORT, () => {
    console.log(`[telederm-patient-portal-nodejs-express-v2026-b51] Server running on port ${PORT}`);
});

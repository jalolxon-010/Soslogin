const express = require('express');
const cors = require('cors');
const setupSwagger = require('./swgger/swagger');
const sequelize = require('./config/database');
require('dotenv').config();

// 1. Login routeni import qilamiz
const loginRoutes = require('./routes/loginRoute');

const app = express();

// Middlewarelar
app.use(express.json());
app.use(cors({
    origin: "*",
}));

// 2. Login yo'nalishini (endpoint) ulaymiz
// Endi barcha login amallari /api manzili orqali ishlaydi
app.use('/api', loginRoutes);

// Swagger sozlamalari
setupSwagger(app);

const PORT = process.env.PORT || 3477;

// Bazaga ulanish va serverni ishga tushirish
sequelize.sync().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on: http://localhost:${PORT}`);
        console.log(`Swagger dokumentatsiya: http://localhost:${PORT}/api-docs`);
    });
}).catch(err => {
    console.error('Ma\'lumotlar bazasiga ulanishda xatolik:', err);
});

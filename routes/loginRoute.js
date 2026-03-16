const express = require('express');
const router = express.Router();
const loginController = require('../controller/login.controller');

/**
 * @swagger
 * tags:
 *   name: LOGINS
 *   description: Viloyatlar administratsiyasi uchun login tizimi
 */


/**
 * @swagger
 * /api/login:
 *   post:
 *     summary: Viloyat administratori tizimga kirishi
 *     tags: [LOGINS]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - region
 *               - password
 *             properties:
 *               region:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Tizimga muvaffaqiyatli kirildi
 *       401:
 *         description: Parol noto'g'ri
 *       404:
 *         description: Viloyat topilmadi
 */
router.post('/login', loginController.login);


/**
 * @swagger
 * /api/region:
 *   get:
 *     summary: Barcha viloyatlarni olish
 *     tags: [LOGINS]
 *     responses:
 *       200:
 *         description: Viloyatlar muvaffaqiyatli olindi
 *       500:
 *         description: Server xatosi
 */
router.get('/region', loginController.getRegions);

module.exports = router;

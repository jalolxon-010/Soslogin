const Joi = require('joi');

/**
 * Login ma'lumotlarini tekshirish sxemasi
 */
const loginSchema = Joi.object({
    // Viloyat nomi: bo'sh bo'lmasligi va string bo'lishi shart
    region: Joi.string()
        .trim()
        .required()
        .messages({
            'string.empty': "Viloyat nomini kiritishingiz shart",
            'any.required': "Viloyat nomi maydoni yuborilmadi"
        }),

    // Parol: bo'sh bo'lmasligi shart
    password: Joi.string()
        .required()
        .messages({
            'string.empty': "Parolni kiritishingiz shart",
            'any.required': "Parol maydoni yuborilmadi"
        })
});

/**
 * Ma'lumotlarni tekshiruvchi funksiya
 */
const validateLogin = (data) => {
    return loginSchema.validate(data, { abortEarly: false }); 
    // abortEarly: false - barcha xatolarni bir vaqtda ko'rsatish uchun
};

module.exports = { validateLogin };

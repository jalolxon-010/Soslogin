const { validateLogin } = require('../validation/loginValidation');
const { getPasswordByRegion } = require('../models/login.model');

let loggedRegions = [];


/**
 * LOGIN
 */
const login = (req, res) => {
  try {

    const { error } = validateLogin(req.body);

    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message
      });
    }

    const { region, password } = req.body;

    const correctPassword = getPasswordByRegion(region);

    if (!correctPassword) {
      return res.status(404).json({
        success: false,
        message: "Viloyat topilmadi"
      });
    }

    if (password !== correctPassword) {
      return res.status(401).json({
        success: false,
        message: "Parol noto'g'ri!"
      });
    }

    const normalizedRegion = region.toLowerCase().trim();

    const exists = loggedRegions.find(r => r.region === normalizedRegion);

    if (!exists) {
      loggedRegions.push({
        region: normalizedRegion,
        password: correctPassword
      });
    }

    res.status(200).json({
      success: true,
      message: `${normalizedRegion} tizimga muvaffaqiyatli kirdi`,
      region: normalizedRegion
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};



/**
 * LOGIN QILGAN REGIONLARNI OLISH
 */
const getRegions = (req, res) => {

  try {

    if (loggedRegions.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Hech qaysi viloyat login qilmagan"
      });
    }

    res.status(200).json({
      success: true,
      data: loggedRegions
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

module.exports = {
  login,
  getRegions
};

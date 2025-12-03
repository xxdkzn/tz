import { body } from 'express-validator';

export const registerValidator = [
  body('firstName')
    .trim()
    .notEmpty()
    .withMessage('Имя обязательно для заполнения')
    .isLength({ min: 1, max: 100 })
    .withMessage('Имя должно быть от 1 до 100 символов'),
  
  body('lastName')
    .trim()
    .notEmpty()
    .withMessage('Фамилия обязательна для заполнения')
    .isLength({ min: 1, max: 100 })
    .withMessage('Фамилия должна быть от 1 до 100 символов'),
  
  body('middleName')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Отчество не должно превышать 100 символов'),
  
  body('dateOfBirth')
    .notEmpty()
    .withMessage('Дата рождения обязательна')
    .isISO8601()
    .withMessage('Неверный формат даты рождения')
    .custom((value) => {
      const date = new Date(value);
      const today = new Date();
      const age = today.getFullYear() - date.getFullYear();
      
      if (age < 0 || age > 150) {
        throw new Error('Неверная дата рождения');
      }
      
      return true;
    }),
  
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email обязателен для заполнения')
    .isEmail()
    .withMessage('Неверный формат email')
    .normalizeEmail(),
  
  body('password')
    .notEmpty()
    .withMessage('Пароль обязателен для заполнения')
    .isLength({ min: 6 })
    .withMessage('Пароль должен содержать минимум 6 символов'),
];

export const loginValidator = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email обязателен для заполнения')
    .isEmail()
    .withMessage('Неверный формат email')
    .normalizeEmail(),
  
  body('password')
    .notEmpty()
    .withMessage('Пароль обязателен для заполнения'),
];


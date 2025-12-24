import * as yup from 'yup';

export const registerSchema = yup.object({
  login: yup
    .string()
    .required('Логин обяз.')
    .min(3, 'Логин должен быть не менее 3 символов')
    .matches(/^[a-zA-Z0-9]+$/, 'Только латиница и цифры'),

  nickname: yup
    .string()
    .required('Никнейм обяз.')
    .max(50, 'Макc. 50 символов'),

  firstName: yup
    .string()
    .required('Имя обяз.')
    .matches(/^[А-Яа-яЁё\s]+$/, 'Только кириллица'),

  lastName: yup
    .string()
    .required('Фамилия обяз.')
    .matches(/^[А-Яа-яЁё\s]+$/, 'Только кириллица'),

  middleName: yup
    .string()
    .nullable()
    .matches(/^[А-Яа-яЁё\s]*$/, 'Только кириллица'),

  gender: yup
    .string()
    .required('Выберите пол')
    .oneOf(['male', 'female', 'not_specified'], 'Неверное значение'),

  email: yup
    .string()
    .required('Email обяз.')
    .email('Неверный формат email'),

  phone: yup
    .string()
    .required('Телефон обяз.')
    .matches(/^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/, 'Формат: +7 (XXX) XXX-XX-XX'),

  password: yup
    .string()
    .required('Пароль обяз.')
    .min(8, 'Пароль должен быть не менее 8 символов')
    .matches(/[A-Z]/, 'Должна быть хотя бы одна заглавная буква')
    .matches(/[a-z]/, 'Должна быть хотя бы одна строчная буква')
    .matches(/\d/, 'Должна быть хотя бы одна цифра'),

  agreeTerms: yup
    .bool()
    .oneOf([true], 'Необходимо согласие с условиями')
});

export const loginSchema = yup.object({
  username: yup.string().required('Логин обяз.'),
  password: yup.string().required('Пароль обяз.')
});

export const profileSchema = yup.object({
  firstName: yup.string().matches(/^[А-Яа-яЁё\s]+$/, 'Только кириллица'),
  lastName: yup.string().matches(/^[А-Яа-яЁё\s]+$/, 'Только кириллица'),
  email: yup.string().email('Неверный формат email'),
});
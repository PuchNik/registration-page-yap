import * as yup from 'yup'
import type { FormData } from '../types/form.types'

export const registrationSchema: yup.ObjectSchema<FormData> = yup.object({
  email: yup
    .string()
    .required('Email обязателен для заполнения')
    .email('Пример корректного E-mail: example@gmail.com '),
  password: yup
    .string()
    .required('Пароль обязателен для заполнения')
    .min(6, 'Пароль должен содержать минимум 6 символов')
    .matches(
      /[A-ZА-ЯЁ]/,
      'Пароль должен содержать хотя бы одну заглавную букву'
    )
    .matches(
      /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/,
      'Пароль должен содержать хотя бы один спецсимвол'
    ),
  confirmPassword: yup
    .string()
    .required('Подтверждение пароля обязательно')
    .oneOf([yup.ref('password')], 'Пароли не совпадают')
})


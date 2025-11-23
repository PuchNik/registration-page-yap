import { useEffect, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import type { FormData } from '../../types/form.types'
import { registrationSchema } from '../../utils/validationSchema'
import { Input } from '../Input'
import { Button } from '../Button'
import './RegistrationForm.css'

export const RegistrationForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid }
  } = useForm<FormData>({
    resolver: yupResolver(registrationSchema),
    mode: 'onBlur'
  })

  const submitButtonRef = useRef<HTMLButtonElement>(null)

  // Автоматический фокус на кнопку, когда форма становится валидной
  useEffect(() => {
    if (isValid && submitButtonRef.current) {
      submitButtonRef.current.focus()
    }
  }, [isValid])

  const onSubmit = (data: FormData) => {
    console.log('Данные формы:', {
      email: data.email,
      password: data.password,
      confirmPassword: data.confirmPassword
    })
  }

  return (
    <form className="registration-form" onSubmit={handleSubmit(onSubmit)}>
      <Input
        id="email"
        type="email"
        label="Email"
        placeholder="example@mail.com"
        error={errors.email?.message}
        {...register('email')}
      />

      <Input
        id="password"
        type="password"
        label="Пароль"
        placeholder="Введите пароль"
        error={errors.password?.message}
        {...register('password')}
      />

      <Input
        id="confirmPassword"
        type="password"
        label="Повтор пароля"
        placeholder="Повторите пароль"
        error={errors.confirmPassword?.message}
        {...register('confirmPassword')}
      />

      <Button
        ref={submitButtonRef}
        type="submit"
        variant="primary"
        fullWidth
        disabled={!isValid}
      >
        Зарегистрироваться
      </Button>
    </form>
  )
}


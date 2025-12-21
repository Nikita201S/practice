import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import ValidationErrors from '../../components/ValidationErrors/ValidationErrors';
import './Login.css';

const loginSchema = yup.object({
  username: yup.string().required('Логин обязателен'),
  password: yup.string().required('Пароль обязателен')
});

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [validationErrors, setValidationErrors] = useState([]);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(loginSchema)
  });

  const onSubmit = async (data) => {
    try {
      setValidationErrors([]);
      
      const result = await login(data);
      
      if (result.success) {
        navigate('/profile');
      } else {

        const errorMessages = [];
        
        if (result.error?.detail) {
          errorMessages.push(result.error.detail);
        } else if (typeof result.error === 'object') {
          Object.entries(result.error).forEach(([field, messages]) => {
            errorMessages.push(`${field}: ${Array.isArray(messages) ? messages.join(', ') : messages}`);
          });
        } else if (result.error) {
          errorMessages.push(result.error);
        } else {
          errorMessages.push('Неверный логин или пароль');
        }
        
        setValidationErrors(errorMessages);
      }
    } catch (error) {
      console.error('Ошибка входа:', error);
      setValidationErrors(['Произошла ошибка при входе']);
    }
  };

  return (
    <div className="login-container">
      <h1>Вход</h1>
      
      {validationErrors.length > 0 && (
        <ValidationErrors errors={validationErrors} />
      )}
      
      <form onSubmit={handleSubmit(onSubmit)} className="login-form">
        <div className="form-group">
          <label htmlFor="username">Логин</label>
          <input
            id="username"
            type="text"
            {...register('username')}
            placeholder="Введите логин"
            className={errors.username ? 'error' : ''}
          />
          {errors.username && <span className="error-message">{errors.username.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="password">Пароль</label>
          <input
            id="password"
            type="password"
            {...register('password')}
            placeholder="Введите пароль"
            className={errors.password ? 'error' : ''}
          />
          {errors.password && <span className="error-message">{errors.password.message}</span>}
        </div>

        <button type="submit" disabled={isSubmitting} className="submit-btn">
          {isSubmitting ? 'Вход...' : 'Войти'}
        </button>

        <div className="login-links">
          <Link to="/register">Нет аккаунта? Зарегистрироваться</Link>
          <Link to="/forgot-password">Забыли пароль?</Link>
        </div>
      </form>
    </div>
  );
};

export default Login;
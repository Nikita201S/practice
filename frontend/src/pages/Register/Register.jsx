import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import InputMask from 'react-input-mask';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import DocumentModal from '../../components/Modals/DocumentModal';
import ValidationErrors from '../../components/ValidationErrors/ValidationErrors';
import './Register.css';


const registerSchema = yup.object({
  login: yup
    .string()
    .required('Логин обязателен')
    .min(3, 'Логин должен быть не менее 3 символов')
    .matches(/^[a-zA-Z0-9]+$/, 'Только латиница и цифры'),
  
  nickname: yup
    .string()
    .required('Никнейм обязателен')
    .max(50, 'Максимум 50 символов'),
  
  firstName: yup
    .string()
    .required('Имя обязательно')
    .matches(/^[А-Яа-яЁё\s]+$/, 'Только кириллица'),
  
  lastName: yup
    .string()
    .required('Фамилия обязательна')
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
    .required('Email обязателен')
    .email('Неверный формат email'),
  
  phone: yup
    .string()
    .required('Телефон обязателен')
    .matches(/^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/, 'Неверный формат телефона'),
  
  password: yup
    .string()
    .required('Пароль обязателен')
    .min(8, 'Пароль должен быть не менее 8 символов')
    .matches(/[A-Z]/, 'Должна быть хотя бы одна заглавная буква')
    .matches(/[a-z]/, 'Должна быть хотя бы одна строчная буква')
    .matches(/\d/, 'Должна быть хотя бы одна цифра'),
  
  agreeTerms: yup
    .bool()
    .oneOf([true], 'Необходимо согласие с условиями')
});


const Register = () => {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [validationErrors, setValidationErrors] = useState([]);
  const [documentModal, setDocumentModal] = useState({
    isOpen: false,
    title: '',
    content: ''
  });

  const { register, handleSubmit, formState: { errors, isSubmitting }, watch } = useForm({
    resolver: yupResolver(registerSchema),
    mode: 'onChange'
  });


  const onSubmit = async (data) => {
    try {
      setValidationErrors([]);
      

      const userData = {
        username: data.login,      
        nickname: data.nickname,
        first_name: data.firstName,
        last_name: data.lastName,
        middle_name: data.middleName || '',
        gender: data.gender,
        email: data.email,
        phone: data.phone.replace(/\D/g, ''),
        password: data.password
      };


      const result = await registerUser(userData);
      
      if (result.success) {
        navigate('/profile');
      } else {

        const backendErrors = Object.entries(result.error || {})
          .map(([field, messages]) => `${field}: ${Array.isArray(messages) ? messages.join(', ') : messages}`);
        
        setValidationErrors(backendErrors);
      }
    } catch (error) {
      console.error('Ошибка регистрации:', error);
      setValidationErrors(['Произошла ошибка при регистрации']);
    }
  };

  const openDocumentModal = (docType) => {

    const documents = {
      terms: {
        title: 'Согласие на обработку персональных данных',
        content: 'Текст документа...'
      },
      offer: {
        title: 'Договор публичной оферты',
        content: 'Текст договора...'
      },
      privacy: {
        title: 'Политика конфиденциальности',
        content: 'Текст политики...'
      }
    };
    
    setDocumentModal({
      isOpen: true,
      ...documents[docType]
    });
  };

  const closeDocumentModal = () => {
    setDocumentModal({ isOpen: false, title: '', content: '' });
  };

  return (
    <div className="register-container">
      <h1>Регистрация</h1>
      
      {validationErrors.length > 0 && (
        <ValidationErrors errors={validationErrors} />
      )}
      
      <form onSubmit={handleSubmit(onSubmit)} className="register-form">

        <div className="form-group">
          <label htmlFor="login">Логин*</label>
          <input
            id="login"
            type="text"
            {...register('login')}
            placeholder="Только латиница, мин. 3 символа"
            className={errors.login ? 'error' : ''}
          />
          {errors.login && <span className="error-message">{errors.login.message}</span>}
        </div>


        <div className="form-group">
          <label htmlFor="nickname">Никнейм*</label>
          <input
            id="nickname"
            type="text"
            {...register('nickname')}
            placeholder="Будет виден всем, макс. 50 символов"
            className={errors.nickname ? 'error' : ''}
          />
          {errors.nickname && <span className="error-message">{errors.nickname.message}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="lastName">Фамилия*</label>
            <input
              id="lastName"
              type="text"
              {...register('lastName')}
              placeholder="Только кириллица"
              className={errors.lastName ? 'error' : ''}
            />
            {errors.lastName && <span className="error-message">{errors.lastName.message}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="firstName">Имя*</label>
            <input
              id="firstName"
              type="text"
              {...register('firstName')}
              placeholder="Только кириллица"
              className={errors.firstName ? 'error' : ''}
            />
            {errors.firstName && <span className="error-message">{errors.firstName.message}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="middleName">Отчество</label>
            <input
              id="middleName"
              type="text"
              {...register('middleName')}
              placeholder="Только кириллица"
              className={errors.middleName ? 'error' : ''}
            />
            {errors.middleName && <span className="error-message">{errors.middleName.message}</span>}
          </div>
        </div>

        {/* Пол */}
        <div className="form-group">
          <label>Пол*</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                value="male"
                {...register('gender')}
              />
              <span>Мужской</span>
            </label>
            <label>
              <input
                type="radio"
                value="female"
                {...register('gender')}
              />
              <span>Женский</span>
            </label>
            <label>
              <input
                type="radio"
                value="not_specified"
                {...register('gender')}
              />
              <span>Не указан</span>
            </label>
          </div>
          {errors.gender && <span className="error-message">{errors.gender.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email*</label>
          <input
            id="email"
            type="email"
            {...register('email')}
            placeholder="example@mail.com"
            className={errors.email ? 'error' : ''}
          />
          {errors.email && <span className="error-message">{errors.email.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="phone">Телефон*</label>
          <InputMask
            id="phone"
            mask="+7 (999) 999-99-99"
            maskChar=" "
            {...register('phone')}
            className={errors.phone ? 'error' : ''}
          >
            {(inputProps) => <input {...inputProps} type="tel" placeholder="+7 (___) ___-__-__" />}
          </InputMask>
          {errors.phone && <span className="error-message">{errors.phone.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="password">Пароль*</label>
          <input
            id="password"
            type="password"
            {...register('password')}
            placeholder="Минимум 8 символов, заглавные, строчные буквы и цифры"
            className={errors.password ? 'error' : ''}
          />
          {errors.password && <span className="error-message">{errors.password.message}</span>}
        </div>

        <div className="form-group checkbox-group">
          <label>
            <input
              type="checkbox"
              {...register('agreeTerms')}
              className={errors.agreeTerms ? 'error' : ''}
            />
            <span>
              Я соглашаюсь с{' '}
              <button type="button" onClick={() => openDocumentModal('terms')} className="document-link">
                Согласием на обработку персональных данных
              </button>
              ,{' '}
              <button type="button" onClick={() => openDocumentModal('offer')} className="document-link">
                Договором публичной оферты
              </button>
              {' '}и{' '}
              <button type="button" onClick={() => openDocumentModal('privacy')} className="document-link">
                Политикой конфиденциальности
              </button>
            </span>
          </label>
          {errors.agreeTerms && <span className="error-message">{errors.agreeTerms.message}</span>}
        </div>

        <button type="submit" disabled={isSubmitting} className="submit-btn">
          {isSubmitting ? 'Регистрация...' : 'Зарегистрироваться'}
        </button>
      </form>

      <DocumentModal
        isOpen={documentModal.isOpen}
        title={documentModal.title}
        content={documentModal.content}
        onClose={closeDocumentModal}
      />
    </div>
  );
};

export default Register;














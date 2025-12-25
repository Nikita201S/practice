import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigate } from 'react-router-dom';

import { registerSchema } from '../../utils/validationSchemas';
import { getPhoneMaskHandler } from '../../utils/formatters';
import { GENDER_OPTIONS, DOCUMENTS } from '../../utils/constants';

import { useAuth } from '../../context/AuthContext';
import DocumentModal from '../../components/Modals/DocumentModal';
import ValidationErrors from '../../components/ValidationErrors/ValidationErrors';
import './Register.css';

const Register = () => {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();

  const [validationErrors, setValidationErrors] = useState([]);
  const [documentModal, setDocumentModal] = useState({
    isOpen: false,
    title: '',
    content: ''
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue
  } = useForm({
    resolver: yupResolver(registerSchema)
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
    setDocumentModal({
      isOpen: true,
      ...DOCUMENTS[docType]
    });
  };

  const closeDocumentModal = () => {
    setDocumentModal({ isOpen: false, title: '', content: '' });
  };

  const phoneMaskHandler = getPhoneMaskHandler(setValue);

  return (
    <div className="">
      <h1 className='head-reg'>Регистрация</h1>

      {validationErrors.length > 0 && (
        <ValidationErrors errors={validationErrors} />
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="regform">
        <div className='gr1'>


          <div className="fgr">
            <label htmlFor="login">Логин <span className='red'>*</span></label>
            <input
              id="login"
              type="text"
              {...register('login')}
              placeholder="Только латиница, мин. 3 символа"
              className={errors.login ? 'error' : ''}
            />
            {errors.login && <span className="error-message">{errors.login.message}</span>}
          </div>

          <div className="fgr">
            <label htmlFor="nickname">Никнейм <span className='red'>*</span></label>
            <input
              id="nickname"
              type="text"
              {...register('nickname')}
              placeholder="макс. 50 символов"
              className={errors.nickname ? 'error' : ''}
            />
            {errors.nickname && <span className="error-message">{errors.nickname.message}</span>}
          </div>


          <div className="fgr">
            <label htmlFor="lastName">Фамилия <span className='red'>*</span></label>
            <input
              id="lastName"
              type="text"
              {...register('lastName')}
              placeholder="Только кириллица"
              className={errors.lastName ? 'error' : ''}
            />
            {errors.lastName && <span className="error-message">{errors.lastName.message}</span>}
          </div>

          <div className="fgr">
            <label htmlFor="firstName">Имя <span className='red'>*</span></label>
            <input
              id="firstName"
              type="text"
              {...register('firstName')}
              placeholder="Только кириллица"
              className={errors.firstName ? 'error' : ''}
            />
            {errors.firstName && <span className="error-message">{errors.firstName.message}</span>}
          </div>

          <div className="fgr">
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

        <div className='gr2'>

          <div className="fgr">
            <label>Пол <span className='red'>*</span></label>
            <div className="radio-group">
              {GENDER_OPTIONS.map((option) => (
                <label key={option.value}>
                  <input
                    type="radio"
                    value={option.value}
                    {...register('gender')}
                    defaultChecked={option.value === 'not_specified'}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
            {errors.gender && <span className="error-message">{errors.gender.message}</span>}
          </div>

          <div className="fgr">
            <label htmlFor="email">Email <span className='red'>*</span></label>
            <input
              id="email"
              type="email"
              {...register('email')}
              placeholder="example@mail.com"
              className={errors.email ? 'error' : ''}
            />
            {errors.email && <span className="error-message">{errors.email.message}</span>}
          </div>

          <div className="fgr">
            <label htmlFor="phone">Телефон <span className='red'> *</span></label>
            <input
              id="phone"
              type="tel"
              {...register('phone', { onChange: phoneMaskHandler })}
              placeholder="+7 (___) ___-__-__"
              className={errors.phone ? 'error' : ''}
            />
            {errors.phone && <span className="error-message">{errors.phone.message}</span>}
          </div>

          <div className="fgr">
            <label htmlFor="password">Пароль <span className='red'>*</span></label>
            <input
              id="password"
              type="password"
              {...register('password')}
              placeholder="Мин. 8 сим., заглавные, строчные буквы и цифры"
              className={errors.password ? 'error' : ''}
            />
            {errors.password && <span className="error-message">{errors.password.message}</span>}
          </div>

          <div className="sogl">
            <label>
              <input
                type="checkbox"
                {...register('agreeTerms')}
                className={errors.agreeTerms ? 'error' : ''}
              />
              <span>
                Я соглашаюсь с{' '}
                <button type="button" onClick={() => openDocumentModal('terms')} className="doclink">
                  Согласием на обработку персональных данных
                </button>
                ,{' '}
                <button type="button" onClick={() => openDocumentModal('offer')} className="doclink">
                  Договором публичной оферты
                </button>
                {' '}и{' '}
                <button type="button" onClick={() => openDocumentModal('privacy')} className="doclink">
                  Политикой конфиденциальности
                </button>
              </span>
            </label>
            {errors.agreeTerms && <span className="error-message">{errors.agreeTerms.message}</span>}
          </div>
        </div>
        <button type="submit" disabled={isSubmitting} className="reg-btn">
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
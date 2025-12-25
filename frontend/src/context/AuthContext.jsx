import { createContext, useState, useContext, useEffect } from 'react';
import axios from '../api/axios';

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    const userData = localStorage.getItem('user');

    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }

    if (userData) {
      setUser(JSON.parse(userData));
    }

    setLoading(false);
  }, []);

  const register = async (userData) => {
    try {
      const response = await axios.post('/auth/register/', userData);

      return await login({
        username: userData.username,
        password: userData.password
      });

    } catch (error) {
      console.error('Registration error:', error.response?.data);
      return {
        success: false,
        error: error.response?.data || { detail: 'Ошибка регистрации' }
      };
    }
  };

  const login = async (credentials) => {
    try {
       const response = await axios.post('/auth/login/', credentials);
      const { access, refresh, user } = response.data;

      localStorage.setItem('access_token', access);
      localStorage.setItem('refresh_token', refresh);
      localStorage.setItem('user', JSON.stringify(user));

      axios.defaults.headers.common['Authorization'] = `Bearer ${access}`;

      setUser(user);
      return { success: true };

    } catch (error) {
      console.error('Login error:', error.response?.data);
      return {
        success: false,
        error: error.response?.data || { detail: 'Ошибка входа' }
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user');
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
  };



const updateProfile = async (profileData) => {
  try {
    console.log('Отправка данных на сервер:', profileData);
    
    const formData = new FormData();
    
    if (profileData.about !== undefined) {
      formData.append('about', profileData.about);
    }
    
    if (profileData.avatar && profileData.avatar instanceof File) {
      formData.append('avatar', profileData.avatar);
      console.log('📎 Файл аватара:', profileData.avatar.name);
    }
    
    if (profileData.banner && profileData.banner instanceof File) {
      formData.append('banner', profileData.banner);
      console.log('📎 Файл баннера:', profileData.banner.name);
    }
    
    const response = await axios.put(
      '/auth/profile/update/',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    console.log('Ответ сервера:', response.data);
    
    const updatedUser = { 
      ...user,
      ...response.data 
    };
    
    console.log('Обновленный пользователь:', updatedUser);

    localStorage.setItem('user', JSON.stringify(updatedUser));

    setUser(updatedUser);
    

    return { 
      success: true, 
      data: response.data,
      user: updatedUser
    };
    
  } catch (error) {
    console.error('Ошибка обновления:', error.response?.data || error);
    return { 
      success: false, 
      error: error.response?.data || { detail: 'Ошибка обновления профиля' }
    };
  }
};


  return (
    <AuthContext.Provider value={{
      user,
      loading,
      register,
      login,
      logout,
      updateProfile,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
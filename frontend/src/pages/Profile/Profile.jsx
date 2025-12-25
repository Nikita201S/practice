import { useState, useRef, useEffect } from 'react';
import './Profile.css';
import avatar from '../../assets/images/avatar.png';
import pen from '../../assets/icons/pen.png';
import defaultBanner from '../../assets/images/default-banner.png';
import { useAuth } from '../../context/AuthContext';

const Profile = () => {
  const { user, updateProfile } = useAuth();

  const [isEditMode, setIsEditMode] = useState(false);
  const [avatarFile, setAvatarFile] = useState(null);
  const [bannerFile, setBannerFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(avatar);
  const [bannerPreview, setBannerPreview] = useState(defaultBanner);
  const [aboutText, setAboutText] = useState('');
  const [tempAboutText, setTempAboutText] = useState('');
  const [loading, setLoading] = useState(false);

  const avatarInputRef = useRef(null);
  const bannerInputRef = useRef(null);

useEffect(() => {
  if (user) {
    console.log('Получен пользователь из контекста:', user);
    

    if (user.avatar) {
      const avatarUrl = user.avatar.startsWith('http') 
        ? user.avatar 
        : `http://localhost:8000${user.avatar}`;
      setAvatarPreview(avatarUrl);
      console.log('Установлен аватар:', avatarUrl);
    } else {
      setAvatarPreview(avatar);
    }
    
    if (user.banner) {
      const bannerUrl = user.banner.startsWith('http') 
        ? user.banner 
        : `http://localhost:8000${user.banner}`;
      setBannerPreview(bannerUrl);
      console.log('Установлен баннер:', bannerUrl);
    } else {
      setBannerPreview(defaultBanner);
    }
    

    if (user.about) {
      setAboutText(user.about);
      setTempAboutText(user.about);
      console.log('Установлено "о себе":', user.about);
    } else {
      setAboutText('');
      setTempAboutText('');
    }
  }
}, [user]);

const handleButtonClick = async () => {
  if (isEditMode) {
    setLoading(true);
    
    const profileData = {
      about: tempAboutText,
    };
    
    if (avatarFile) {
      profileData.avatar = avatarFile;
    }
    
    if (bannerFile) {
      profileData.banner = bannerFile;
    }
    
    console.log('Отправляемые данные:', profileData);
    
    const result = await updateProfile(profileData);
    
    console.log('Результат обновления:', result);
    
    setLoading(false);
    
    if (result.success) {

      if (result.data.avatar) {
        const avatarUrl = result.data.avatar.startsWith('http') 
          ? result.data.avatar 
          : `http://localhost:8000${result.data.avatar}`;
        setAvatarPreview(avatarUrl);
      }
      
      if (result.data.banner) {
        const bannerUrl = result.data.banner.startsWith('http') 
          ? result.data.banner 
          : `http://localhost:8000${result.data.banner}`;
        setBannerPreview(bannerUrl);
      }
      

      setAboutText(result.data.about || tempAboutText);
      setTempAboutText(result.data.about || tempAboutText);
      

      setAvatarFile(null);
      setBannerFile(null);
      

      setIsEditMode(false);
      
      console.log('Состояния обновлены');
      

      alert('Профиль успешно обновлен!');
      
    } else {
      console.error('Ошибка:', result.error);
      alert('Ошибка при сохранении: ' + 
        (result.error?.detail || 
         result.error?.message || 
         'Неизвестная ошибка'));
    }
  } else {

    setTempAboutText(aboutText);
    setIsEditMode(true);
  }
};

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 15 * 1024 * 1024) {
        alert('Файл слишком большой. Максимальный размер: 15MB');
        return;
      }
      
      if (!file.type.startsWith('image/')) {
        alert('Пожалуйста, выберите изображение');
        return;
      }
      
      setAvatarFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBannerChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 20 * 1024 * 1024) {
        alert('Файл слишком большой. Максимальный размер: 20MB');
        return;
      }
      
      if (!file.type.startsWith('image/')) {
        alert('Пожалуйста, выберите изображение');
        return;
      }
      
      setBannerFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setBannerPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAvatarClick = () => {
    if (isEditMode) {
      avatarInputRef.current.click();
    }
  };

  const handleBannerClick = () => {
    if (isEditMode) {
      bannerInputRef.current.click();
    }
  };

  return (
    <div className="profile">
      <div className='mainprof'>

        <div 
          className='headprof' 
          style={{ 
            backgroundImage: `url(${bannerPreview})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
          onClick={handleBannerClick}
        >
          {isEditMode && (
            <div className="square1">
              <img className="pen" src={pen} alt="pen" />
            </div>
          )}
        </div>

        <input
          type="file"
          ref={avatarInputRef}
          onChange={handleAvatarChange}
          accept="image/*"
          style={{ display: 'none' }}
        />
        <input
          type="file"
          ref={bannerInputRef}
          onChange={handleBannerChange}
          accept="image/*"
          style={{ display: 'none' }}
        />

        <div className='blockprof'>

          <div className="avatar-container" onClick={handleAvatarClick}>
            <img 
              className="ava" 
              src={avatarPreview} 
              alt="avatar" 
            />
            {isEditMode && (
              <div className="square2">
                <img className="pen" src={pen} alt="pen" />
              </div>
            )}
          </div>

          <form>
            <textarea
              value={isEditMode ? tempAboutText : aboutText}
              onChange={(e) => setTempAboutText(e.target.value)}
              className='inpprof'
              placeholder='Информация о себе...'
              disabled={!isEditMode}
              rows="4"
            />

            <button 
              type="button" 
              className='btnprof'
              onClick={handleButtonClick}
              disabled={loading}
            >
              {loading ? 'Сохранение...' : (isEditMode ? 'Применить' : 'Изменить')}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
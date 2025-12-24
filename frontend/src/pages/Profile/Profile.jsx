import { useState, useRef } from 'react';
import './Profile.css';
import avatar from '../../assets/images/avatar.png';
import pen from '../../assets/icons/pen.png';
import defaultBanner from '../../assets/images/default-banner.png'; // Или цвет

const Profile = () => {

  const [isEditMode, setIsEditMode] = useState(false);
  const [avatarFile, setAvatarFile] = useState(null);
  const [bannerFile, setBannerFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(avatar);
  const [bannerPreview, setBannerPreview] = useState(defaultBanner);
  const [aboutText, setAboutText] = useState('');
  const [tempAboutText, setTempAboutText] = useState('');

  const avatarInputRef = useRef(null);
  const bannerInputRef = useRef(null);


  const handleButtonClick = () => {
    if (isEditMode) {

      setAboutText(tempAboutText);

      console.log('Сохранение данных:', {
        avatar: avatarFile,
        banner: bannerFile,
        about: tempAboutText
      });
      setIsEditMode(false);
    } else {

      setTempAboutText(aboutText);
      setIsEditMode(true);
    }
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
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
          style={{ backgroundImage: `url(${bannerPreview})` }}
          onClick={handleBannerClick}
        >
          {isEditMode && (
            <div className="">
              <div className="square"><img className="pen" src={pen} alt="pen" /></div>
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

          <div className="" onClick={handleAvatarClick}>
            <img 
              className="ava" 
              src={avatarPreview} 
              alt="avatar" 
            />
            {isEditMode && (
              <div className="">
                <div className="square"><img className="pen" src={pen} alt="pen" /></div>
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
            >
              {isEditMode ? 'Применить' : 'Изменить'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
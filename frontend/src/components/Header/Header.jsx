import { Link, useNavigate } from 'react-router-dom';
import './Header.css';
import logo from '../../assets/icons/logo.png';
import { useAuth } from '../../context/AuthContext';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="head_gr">
        <Link to="/">
          <img className="logo" src={logo} alt="логотип" />
        </Link>

        <nav>
          <ul className='head_ul'>
            <li>
              <Link to="/">
                Главная
              </Link>
            </li>
            
            {user && ( 
              <li>
                <Link to="/profile">
                  Личный кабинет
                </Link>
              </li>
            )}
            
            <li>
              <Link to="/about">
                О нас
              </Link>
            </li>
            <li>
              <Link to="/news">
                Новости
              </Link>
            </li>
          </ul>
        </nav>
        
        <div className='head_buts'>
          {user ? (
            <div className="">
              <button onClick={handleLogout} className='btn_vh'>
                Выйти
              </button>
            </div>
          ) : (

            <>
              <div>
                <Link to="/login" className='btn_vh'>Вход</Link>
              </div>
              <div>
                <Link to="/register" className='btn_reg'>Регистрация</Link>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
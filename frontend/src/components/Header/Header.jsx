import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Header.css';
import logo from '../../assets/icons/logo.png';

const Header = () => {

  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };




  return (
    <header className="header">
      <div className="head_gr">
        <Link to="/">
          <img className="logo" src={logo} alt="лого" />
        </Link>


        <nav>
          <ul className='head_ul'>
            <li>
              <Link to="/">
                Главная
              </Link></li>
            <li>
              <Link to="/profile">
                Личный кабинет
              </Link></li>
            <li>
              <Link to="/about">
                О нас
              </Link></li>
            <li>
              <Link to="/news">
                Новости
              </Link></li>
          </ul>
        </nav>
        <div className='head_buts'>
          <div>
            <a className='btn_vh' href="">вход</a>
          </div>

          <div>
            <a className='btn_reg' href="">регистрация</a>
          </div>
        </div>
      </div>

    </header>
  );
};

export default Header;
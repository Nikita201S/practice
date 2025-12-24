import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Header from './components/Header/Header';
import Home from './pages/Home/Home';
import About from './pages/About/About';
import News from './pages/News/News';
import Login from './pages/Login/Login';
import Register from './pages/Register/Register';
import Profile from './pages/Profile/Profile';
import Card from './pages/Card/Card';
import './App.css';


function App() {
  return (
    <div className="App">
      <Header />
      <main className="">
        <Routes>

          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/news" element={<News />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/Card" element={<Card />} />
          
        </Routes>
      </main>
    </div>
  );
}

export default App;
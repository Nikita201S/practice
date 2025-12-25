import './News.css';
import nvidia from '../../assets/images/nvidia.png';
import stars from '../../assets/icons/Star.png';
import { Link } from 'react-router-dom';

const News = () => {
  return (
    <div>
      <div className='newsblock'>


        <div className='zagblock'>
          <b>NVIDIA предложила ИИ-концепцию для инженерного моделирования</b>
        </div>

        <div className='txtblock'>
          NVIDIA Research предлагает смену парадигмы Computer-Aided Engineering (CAE) на AI-Aided Engineering.
          Вместо прямых вычислений предлагается использовать ИИ-модели, обученные на физических законах и данных симуляций.
          Такие модели работают как быстрая замена классическим расчётам. Например, прогноз погоды можно сделать за минуты вместо дней.
        </div>


        <img className="mainimg" src={nvidia} alt="nvidia" />


        <div className='bottompanel'>
          <div className='newsdate'>01.07.2025</div>

          <div className='blockstars'>
            <div className='stars'>0</div>
            <img className="" src={stars} alt="stars" />
          </div>

          <Link to="/Card">
          <div className='newsbtn'>
            Читать далее
          </div>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default News;
import image1 from '../../assets/images/1.png';
import image2 from '../../assets/images/2.png';
import image3 from '../../assets/images/3.png';
import nvidia from '../../assets/images/nvidia.png';
import open from '../../assets/images/open.png';
import software from '../../assets/images/software.png';
import './Home.css';
const Home = () => {
  return (
    <div className='home'>


      <div className="leftbar">
        <div className='zagbar'>
          <h2 className='headbar'>
            ТЕХНОЛОГИИ
          </h2>
        </div>
        <div className='blocks'>


          <div className="lbblock">

            <img className="logo" src={image1} alt="изображение 1" />

            OpenAI незаметно внедряет модульную структуру навыков Anthropic
            для повышения возможностей агентов
          </div>

          <div className="lbblock">

            <img className="logo" src={image2} alt="изображение 2" />

            Росавиация: в российских самолётах может
            появиться доступ к спутниковому интернету от «Бюро 1440»
          </div>

          <div className="lbblock">

            <img className="logo" src={image3} alt="изображение 3" />

            Компания Runway представила первую общую
            мировую модель наряду с масштабными обновлениями Gen-4.5
          </div>
        </div>
      </div>

      <div className='main'>
        <div className='mainnews'>
          <div className='firstnews'>
            <img className="" src={nvidia} alt="nvidia" />

            <div className='maintxtnews'>
              NVIDIA предложила ИИ-концепцию для инженерного моделирования
            </div>
            <div className='maindate'>01.07.2025</div>

          </div>
          <div className='minigroup'>
            <div className='secondnews'>
              <img className="" src={open} alt="open" />

              <div className='txtnews'>
                Oracle перенесла сроки завершения строительства ЦОД для OpenAI с 2027 на 2028 год
              </div>
              <div className='date'>28.02.2025</div>
            </div>

            <div className='trinitynews'>
              <img className="" src={software} alt="software" />

              <div className='txtnews'>
                Студия id Software создаёт «всеобъемлющий» профсоюз
              </div>
              <div className='date'>13.09.2025</div>

            </div>
          </div>





        </div>
      </div>

      <div className='rightbar'>
        <div className='zagbar'>
          <h2 className='headbar'>
            Поиск
          </h2>
        </div>
        <form className='hform' action="">
          <input type="text" className='insearch' placeholder='Поиск..' />

          <button className='btnsearch'><b>НАЙТИ</b></button>
        </form>





      </div>










    </div>
  );
};

export default Home;
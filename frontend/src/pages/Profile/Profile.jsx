import './Profile.css';
import avatar from '../../assets/images/avatar.png';

const Profile = () => {
  return (
    <div className="profile">

      <div className='mainprof'>

        <div className='headprof'></div>
        <div className='blockprof'>
          <img className="ava" src={avatar} alt="avatar" />
          <form action="">
            <textarea type="text" className='inpprof' placeholder='Информация о себе..'/>

            <button className='btnprof'>Изменить</button>

          </form>

        </div>



      </div>


    </div>
  );
};

export default Profile;
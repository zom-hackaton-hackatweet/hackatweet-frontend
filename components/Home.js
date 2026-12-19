import styles from '../styles/Home.module.css';
import Tweet from './Tweet';
import Trends from './Trends';
import LastTweets from './LastTweets';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../reducers/user';

function Home() {
  const user = useSelector((state) => state.user.value);
  const dispatch = useDispatch();
  const router = useRouter();

  const handleLogout = () => {
    dispatch(logout());
    router.push('/');
  };

 /* useEffect(() => { 
    if (!user.token) router.push('/'); }, [user.token]);*/

  return (
    <div className={styles.container}>
      <div className={styles.leftSection}>
        <Link href="/home">
          <a>
            <img src="/logo.png" alt="Logo" className={styles.logo} />
          </a>
        </Link>
        <div className={styles.userBlock}>
          <div className={styles.user}>
            <img src="/avatar.png" alt="Avatar" className={styles.avatar} />
            <div>
              <p className={styles.firstname}>{user.firstname}</p>
              <p className={styles.username}>@{user.username}</p>
            </div>
          </div>
          <button className={styles.logout} onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div className={styles.middleSection}>
        <h2 className={styles.title}>Home</h2>
        <Tweet />
        <LastTweets />
      </div>

      <div className={styles.rightSection}>
        <Trends />
      </div>
    </div>
  );
}

export default Home;

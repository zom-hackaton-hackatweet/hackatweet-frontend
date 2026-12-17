import styles from '../styles/Home.module.css';
import Trends from './Trends';
import LastTweets from './LastTweets';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../reducers/user';

// Page hashtag : même structure que Home, avec une barre de recherche
// et la liste des tweets du hashtag sélectionné au milieu
function Hashtag() {
  const user = useSelector((state) => state.user.value);
  const router = useRouter();
  const hashtag = router.query.hashtag || '';

  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
    router.push('/');
  };

  // Quand le hashtag de l'URL change, on l'affiche dans la barre de recherche
  useEffect(() => {
    if (hashtag) {
      setSearch('#' + hashtag);
    }
  }, [hashtag]);

  const handleSearch = () => {
    const name = search.trim().replace(/^#+/, '');
    if (!name) {
      setError('Please enter a hashtag');
      return;
    }
    setError('');
    router.push(`/hashtag/${encodeURIComponent(name)}`);
  };

  return (
    <div className={styles.container}>
      <div className={styles.leftSection}>
        <Link href="/home">
          <a>
            <img src="/logo.png" alt="Logo" className={styles.logo} />
          </a>
        </Link>
        <div>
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
        <h2 className={styles.title}>Hashtag</h2>
        <input
          type="text"
          className={styles.search}
          placeholder="#hashtag"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setError('');
          }}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
        {error && <p className={styles.error}>{error}</p>}
        {hashtag && <LastTweets hashtag={hashtag} />}
      </div>

      <div className={styles.rightSection}>
        <Trends />
      </div>
    </div>
  );
}

export default Hashtag;

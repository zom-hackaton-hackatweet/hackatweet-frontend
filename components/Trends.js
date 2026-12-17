import styles from '../styles/Trends.module.css';
//import { useDispatch, useSelector } from 'react-redux';
//import { addUserInfosToStore } from '../reducers/user';
import { useState, useEffect } from 'react';
import Link from 'next/link';


function Trends() {
	//const dispatch = useDispatch();
  //const user = useSelector((state) => state.user.value);

  const [trends, setTrends] = useState( [] );

	useEffect( () => {
    const fetchTrends = async () => {
      const trds = await fetch( process.env.NEXT_PUBLIC_BACKEND + '/trends' );
      const trdsObj= await trds.json();
      if (trdsObj.result) {
        setTrends( trdsObj.trends );
      }
    }

    fetchTrends();
	}, []);
/*
	const handleClick = () => {
		fetch('http://localhost:3000/users/signup', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({ username: usernameInput }),
		})
			.then(response => response.json())
			.then(userData => {
				// Write your code here
				dispatch( addUserInfosToStore( {
					username: usernameInput,
					token: userData.newUserInfos.token, }
 				) );
				setUsernameInput('');
			});
	};
*/
  // Au clic sur un hashtag : redirection vers /hashtag/<nom> (sans le '#')
  const trds = trends.map( (trd, idx) => {
    const name = String( trd.hashtag ).replace( /^#+/, '' );
    return (
      <Link key={idx} href={`/hashtag/${encodeURIComponent(name)}`}>
        <a className={styles.trend}>
          <p className={styles.hashtag}>#{name}</p>
          <p className={styles.count}>{trd.tweets_nb} {trd.tweets_nb > 1 ? 'Tweets' : 'Tweet'}</p>
        </a>
      </Link>
    );
  } );

  return (
    <main className={styles.main}>
      <h2 className={styles.title}>Trends</h2>
      <div className={styles.box}>
        { trds }
      </div>
    </main>
  );
}

export default Trends;

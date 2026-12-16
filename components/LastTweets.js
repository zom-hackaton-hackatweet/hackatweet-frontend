import styles from '../styles/LastTweets.module.css';
import { useSelector } from 'react-redux';
import { useState, useEffect } from 'react';
import Tweet from './Tweet';

// lit la liste des tweets
function LastTweets() {
  const [tweetsDB, setTweetsDB] = useState( [] );

	useEffect( () => {
    const fetchTweets = async () => {
      const tws = await fetch( process.env.NEXT_PUBLIC_BACKEND + '/tweets' );
      const twsObj= await tws.json();
      if (twsObj.result) {
        setTweetsDB( twsObj.tweets );
      }
    }

    fetchTweets();
	}, []);

  const tweetsList = useSelector((state) => state.tweets.value);

  let tweets = <p>No tweets</p>;
  if (tweetsDB.length > 0) {
    tweets = tweetsDB.map( (tw,i) => { return (
      <div key={i}>
        <p>{tw.content}</p>
        <p>{tw.date}</p>
        <p>{tw.owner.username}</p>
        <p>{tw.owner.firstname}</p>
        <p>{tw.likes.length} likes</p>
      </div> ) } )
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <img src="avatar.png" alt="Avatar" className={styles.avatar} />
        {tweets}
      </div>
      <div className={styles.actions}>

      </div>
    </div>

  );
}

export default LastTweets;

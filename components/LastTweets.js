import styles from '../styles/LastTweets.module.css';
import { useSelector } from 'react-redux';
import Tweet from './Tweet';

// lit la liste des tweets
function LastTweets() {

  const tweetsList = useSelector((state) => state.tweets.value);

  let tweets = <p>No tweets</p>;
  if (tweetsList.length > 0) {
    tweets = tweetsList.map((data,i) => {
      return <Tweet key={i} {...data} isLiked />;
    })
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
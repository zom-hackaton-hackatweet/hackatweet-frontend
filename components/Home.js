import styles from '../styles/Home.module.css';
import Tweet from './Tweet';
import Trends from './Trends';
import LastTweets from './LastTweets'
import { useState } from 'react';

function Home() {



  return (

 <div className={styles.container}>
      <div className={styles.leftSection}>
        <img src="twitter-logo.png" alt="Logo" className={styles.logo} />
        <div className={styles.user}>
          <img src="avatar.png" alt="Avatar" className={styles.avatar} />
          <div>
            <p className={styles.firstname}>John</p>
            <p className={styles.username}>@JohnCena</p>
          </div>
        </div>
      </div>

      <div className={styles.middleSection}>
        <h2 className={styles.title}>Home</h2>
        <Tweet />
        
      </div>

      <div className={styles.rightSection}>
        <h2 className={styles.title}>Trends</h2>
        <Trends />
      </div>
    </div>
  );
}

export default Home;

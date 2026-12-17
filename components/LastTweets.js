import styles from '../styles/LastTweets.module.css';
import { useSelector } from 'react-redux';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart , faTrashCan } from '@fortawesome/free-solid-svg-icons';

// lit la liste des tweets
function LastTweets( props ) {
  const [tweetsDB, setTweetsDB] = useState( [] );
	const user = useSelector((state) => state.user.value);

	// props.hashtag (sans '#') : si fourni, ne garde que les tweets contenant #hashtag
	useEffect( () => {
    const fetchTweets = async () => {
      const tws = await fetch( process.env.NEXT_PUBLIC_BACKEND + '/tweets' );
      const twsObj= await tws.json();
      if (twsObj.result) {
        let list = twsObj.tweets;
        if ( props.hashtag ) {
          const escaped = props.hashtag.replace( /[.*+?^${}()|[\]\\]/g, '\\$&' );
          const regex = new RegExp( `#${escaped}(?![\\w])`, 'i' );
          list = list.filter( tw => regex.test( tw.content ) );
        }
        setTweetsDB( list );
      }
    }

    fetchTweets();
	}, [props.hashtag]);

  const tweetsList = useSelector((state) => state.tweets.value);

  let tweets = props.hashtag
    ? <p>No tweets found with #{props.hashtag}</p>
    : <p>No tweets</p>;
  if (tweetsDB.length > 0) {
    tweets = tweetsDB.map( (tw,i) => { return (
      <div key={i}>
        <Image src="/avatar.png" alt="Avatar" width={64} height={64} className={styles.avatar} />
        <span>{tw.owner.firstname}</span>
        <span>@{tw.owner.username}</span>
        <span>{tw.date}</span>
        <p>{tw.content}</p>
				<FontAwesomeIcon icon={faHeart}
          //onClick={() => handleBookmarkClick()}
          style={{ 'color': tw.likes.includes( user.username ) ? 'red' : 'black' }}
          //className={styles.bookmarkIcon}
        />
        <span>{tw.likes.length}</span>
  			{ ( user.username === tw.owner.username ) && <FontAwesomeIcon icon={faTrashCan}
          //onClick={() => handleBookmarkClick()}
          //style={iconStyle}
          //className={styles.bookmarkIcon}
        /> }
      </div>
    ) } )
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        {tweets}
      </div>
      <div className={styles.actions}>

      </div>
    </div>

  );
}

export default LastTweets;

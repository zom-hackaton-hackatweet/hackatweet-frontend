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

	useEffect( () => {
    const fetchTweets = async () => {
      let tws = {};
      if ( props.withHashtagId && ( user.hashtagId.length === user.hashtagIdLen ) ) {
        tws = await fetch( process.env.NEXT_PUBLIC_BACKEND + '/trends/id/' + user.hashtagId, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' },
        } );
        const twsObj= await tws.json();
        if ( twsObj.result ) {
          const idlist = twsObj.trend.tweet_ids;
          tws = await fetch( process.env.NEXT_PUBLIC_BACKEND + '/tweets?ids=' + idlist.join(','), {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
          } );
        }
      } else {
        tws = await fetch( process.env.NEXT_PUBLIC_BACKEND + '/tweets' );
      }
      const twsObj= await tws.json();
      if (twsObj.result) {
        setTweetsDB( twsObj.tweets );
      }
    }

    fetchTweets();
	}, []);


  const handleLikeClick = async ( _id ) => {
    const tws = await fetch( process.env.NEXT_PUBLIC_BACKEND + '/tweets/byid', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ _id, token: user.token }),
    } );
    const twsObj= await tws.json();
    if ( twsObj.result ) {
      setTweetsDB( tweetsDB.map( (tw) => {
        return ( tw._id === _id ) ? { ...tw, likes: twsObj.likes }: tw;
      } ) );
    }
  }


  const handleDeleteClick = async ( _id ) => {
    const tws = await fetch( process.env.NEXT_PUBLIC_BACKEND + '/tweets/byid', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ _id, token: user.token }),
    } );
    const twsObj= await tws.json();
    if ( twsObj.result ) {
      setTweetsDB( tweetsDB.filter( (tw) => { return ( tw._id !== _id ); } ) );
    }
  }


  let tweets = <p>No tweets</p>;
  if (tweetsDB.length > 0) {
    tweets = tweetsDB.map( (tw,i) => { return (
      <div key={i}>
        <Image src="/avatar.png" alt="Avatar" width={64} height={64} className={styles.avatar} />
        <span>{tw.owner.firstname}</span>
        <span>@{tw.owner.username}</span>
        <span>{tw.date}</span>
        <p>{tw.content}</p>
				<FontAwesomeIcon icon={faHeart}
          onClick={() => handleLikeClick( tw._id )}
          style={{ 'color': tw.likes.includes( user.username ) ? 'red' : 'black' }}
          //className={styles.bookmarkIcon}
        />
        <span>{tw.likes.length}</span>
  			{ ( user.username === tw.owner.username ) && <FontAwesomeIcon icon={faTrashCan}
          onClick={() => handleDeleteClick( tw._id )}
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

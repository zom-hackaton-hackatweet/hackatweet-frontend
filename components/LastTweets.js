import styles from '../styles/LastTweets.module.css';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import moment from 'moment';
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart , faTrashCan } from '@fortawesome/free-solid-svg-icons';
import { setTweets, deleteTweet, updateLikes } from '../reducers/tweets';

// lit la liste des tweets


function LastTweets( props ) {
  
	const user = useSelector((state) => state.user.value);
  const dispatch = useDispatch();
  const tweetsDB = useSelector((state) => state.tweets.value);

	useEffect( () => {
    const fetchTweets = async () => {
      let tws = {};
      if ( props.withHashtagId && ( user.hashtagId.length === user.hashtagIdLen ) ) { // je ne sais pas d'où sort la props withHashtagId 
        tws = await fetch( process.env.NEXT_PUBLIC_BACKEND + '/trends/id/' + user.hashtagId, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' },
        } );
        const twsObj= await tws.json();
        if ( twsObj.result ) return;
          const idlist = twsObj.trend.tweet_ids;
          tws = await fetch( process.env.NEXT_PUBLIC_BACKEND + '/tweets?ids=' + idlist.join(','), {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
          } );
        
      } else {
        tws = await fetch( process.env.NEXT_PUBLIC_BACKEND + '/tweets' );
      }
      const twsObj= await tws.json();
      if (twsObj.result) {
        dispatch(setTweets(twsObj.tweets));
      }
    }

    fetchTweets();
	}, [props.withHashtagId, user.hashtagId]);


  const handleLikeClick = async ( _id ) => {
    const tws = await fetch( process.env.NEXT_PUBLIC_BACKEND + '/tweets/byid', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ _id, token: user.token }),
    } );
    const twsObj= await tws.json();
    if ( twsObj.result ) {
      dispatch(updateLikes({_id, likes: twsObj.likes}));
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
      dispatch(deleteTweet({_id}));
    }
  }


  let tweets = <p>No tweets</p>;
  if (tweetsDB.length > 0) {
    tweets = tweetsDB.map( (tw) => { return (
      <div key={tw._id}>
        <Image src="/avatar.png" alt="Avatar" width={64} height={64} className={styles.avatar} />
        <span>{tw.owner.firstname}</span>
        <span>@{tw.owner.username}</span>
        <span>{moment(tw.date).fromNow()}</span>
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

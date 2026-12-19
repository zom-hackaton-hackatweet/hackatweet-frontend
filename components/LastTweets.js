import styles from '../styles/LastTweets.module.css';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import moment from 'moment';
import Link from 'next/link';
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
        if (!twsObj.result ) return;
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


  // Découpe le texte pour afficher les #hashtags en bleu et cliquables
  const formatContent = (content) =>
    content.split( /(#\w+)/g ).map( (part, i) =>
      part.startsWith('#')
        ? <Link key={i} href={`/hashtag/${encodeURIComponent(part.slice(1))}`}>
            <a className={styles.hashtag}>{part}</a>
          </Link>
        : part
    );

  let tweets = <p className={styles.empty}>No tweets</p>;
  if (tweetsDB.length > 0) {
    tweets = tweetsDB.map( (tw) => { return (
      <div key={tw._id} className={styles.tweet}>
        <div className={styles.header}>
          <img src="/avatar.png" alt="Avatar" className={styles.avatar} />
          <span className={styles.firstname}>{tw.owner.firstname}</span>
          <span className={styles.meta}>@{tw.owner.username} · {moment(tw.date).fromNow(true)}</span>
        </div>
        <p className={styles.content}>{formatContent(tw.content)}</p>
        <div className={styles.actions}>
          <FontAwesomeIcon icon={faHeart}
            className={styles.icon}
            onClick={() => handleLikeClick( tw._id )}
            style={{ 'color': tw.likes.includes( user.username ) ? '#e0245e' : 'white' }}
          />
          <span>{tw.likes.length}</span>
          { ( user.username === tw.owner.username ) && <FontAwesomeIcon icon={faTrashCan}
            className={styles.delete}
            onClick={() => handleDeleteClick( tw._id )}
          /> }
        </div>
      </div>
    ) } )
  }

  return (
    <div className={styles.container}>
      {tweets}
    </div>
  );
}

export default LastTweets;
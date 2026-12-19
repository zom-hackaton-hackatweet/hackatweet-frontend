import styles from '../styles/LastTweets.module.css';
import { useSelector } from 'react-redux';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import moment from 'moment';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart , faTrashCan } from '@fortawesome/free-solid-svg-icons';
import { handleClientScriptLoad } from 'next/script';
import tweets from '../reducers/tweets'

// lit la liste des tweets
function LastTweets( props ) {
  const [tweetsDB, setTweetsDB] = useState( [] );
	const user = useSelector((state) => state.user.value);
  const tweet = useSelector((state) => state.tweets.value)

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
	}, [props.hashtag, tweet]);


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


  // Découpe le texte pour afficher les #hashtags en bleu et cliquables
  const formatContent = (content) =>
    content.split( /(#\w+)/g ).map( (part, i) =>
      part.startsWith('#')
        ? <Link key={i} href={`/hashtag/${encodeURIComponent(part.slice(1))}`}>
            <a className={styles.hashtag}>{part}</a>
          </Link>
        : part
    );

  let tweets = props.hashtag
    ? <p className={styles.empty}>No tweets found with #{props.hashtag}</p>
    : <p className={styles.empty}>No tweets</p>;
  if (tweetsDB.length > 0) {
    tweets = tweetsDB.map( (tw,i) => { return (
      <div key={i} className={styles.tweet}>
        <div className={styles.header}>
          <img src="/avatar.png" alt="Avatar" className={styles.avatar} />
          <span className={styles.firstname}>{tw.owner.firstname}</span>
          <span className={styles.meta}>@{tw.owner.username} · {moment(tw.date).fromNow(true)}</span>
        </div>
        <p className={styles.content}>{formatContent(tw.content)}</p>
        <div className={styles.actions}>
          <FontAwesomeIcon icon={faHeart}
            className={styles.icon}
            style={{ 'color': tw.likes.includes( user.username ) ? '#e0245e' : 'white' }}  onClick={() => handleLikeClick(tw._id)}
          />
          <span>{tw.likes.length}</span>
          { ( user.username === tw.owner.username ) && <FontAwesomeIcon icon={faTrashCan}
            className={styles.delete}  onClick={() => handleDeleteClick(tw._id)}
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

import styles from '../styles/Tweet.module.css';
import { useState, useEffect } from 'react';
import  {useDispatch, useSelector} from 'react-redux';
import { addTweet } from '../reducers/tweets';


//modifie/ajoute un tweet à la liste
function Tweet() {

  const [contentText, setContentText] = useState('');
  
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.value);

  const handleSubmit = () => {
    
    const content = contentText.trim();

    if(!content || !user.token) return;

    fetch('https://hackatweet-backend-zom.vercel.app/tweets'), {
      method: 'POST',
      headers: {'Content-type': 'application/json'},
      body: JSON.stringify({content, token: user.token})
    }
    .then(response => response.json())
    .then(data => {
      if(!data.result) return;

      dispatch(addTweet({
        _id: data._id,
        content,
        date: new Date().toISOString(),
        owner_id: {firstname: user.firstname, username: user.username},
        liked_ids: []
      }));
      setContentText('');
    })
    .catch((error)=> console.error(error))
  }

  return (
    <div className={styles.container}>
      <textarea
        className={styles.input}
        placeholder="What's up?"
        maxLength={280}
        onChange={(e) => setContentText(e.target.value)}
        value={contentText}
      />
      <div className={styles.footer}>
        <span>{contentText.length}/280</span>
        <button className={styles.button} onClick={()=> handleSubmit()} >Tweet</button>
      </div>
    </div>
  );
}

export default Tweet;
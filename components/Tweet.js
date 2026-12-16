import styles from '../styles/Tweet.module.css';
import { useState } from 'react';


//modifie/ajoute un tweet à la liste
function Tweet() {

  const [content, setContent] = useState('');

  return (
    <div className={styles.container}>
      <textarea
        className={styles.input}
        placeholder="What's up?"
        maxLength={280}
        onChange={(e) => setContent(e.target.value)}
        value={content}
      />
      <div className={styles.footer}>
        <span>{content.length}/280</span>
        <button className={styles.button}>Tweet</button>
      </div>
    </div>
  );
}

export default Tweet;
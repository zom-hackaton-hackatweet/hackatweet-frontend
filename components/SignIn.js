import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { login } from '../reducers/user';
import { useRouter } from 'next/router';
import styles from '../styles/Modal.module.css';

export default function SignIn({ closeModal }) {
  const dispatch = useDispatch();
  const [signInUsername, setSignInUsername] = useState('');
  const [signInPassword, setSignInPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  // Le <form> permet de valider avec la touche Entrée
  const handleConnection = (e) => {
    e.preventDefault(); // évite le rechargement de la page

    if (!signInUsername.trim() || !signInPassword) {
      setError('Please fill in all fields');
      return;
    }

    fetch(process.env.NEXT_PUBLIC_BACKEND + '/users/signin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: signInUsername, password: signInPassword }),
    })
      .then(response => response.json())
      .then(data => {
        if (data.result) {
          dispatch(login({ username: signInUsername, token: data.token, firstname: data.firstname }));
          setSignInUsername('');
          setSignInPassword('');
          closeModal();
          router.push('/home');
        } else {
          setError(data.error,);
        }
      })
      .catch(() => setError('Server unreachable'));
  };

  return (
    <form className={styles.form} onSubmit={handleConnection}>
      <img src='/logo.png' alt='Logo' className={styles.logo} />
      <h2 className={styles.title}>Connect to Hackatweet</h2>
      <input className={styles.input} type='text' placeholder='Username' id='signinUsername' autoFocus onChange={(e) => setSignInUsername(e.target.value)} value={signInUsername} />
      <input className={styles.input} type='password' placeholder='Password' id='signinPassword' onChange={(e) => setSignInPassword(e.target.value)} value={signInPassword} />
      {error && <p className={styles.error}>{error}</p>}
      <button className={styles.button} type='submit'>Sign in</button>
    </form>
  );
}

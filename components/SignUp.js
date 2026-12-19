import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { login } from '../reducers/user';
import { useRouter } from 'next/router';
import styles from '../styles/Modal.module.css';

export default function SignUp({ closeModal }) {
  const dispatch = useDispatch();
  const [signUpFirstname, setSignUpFirstname] = useState('');
  const [signUpUsername, setSignUpUsername] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  // Le <form> permet de valider avec la touche Entrée
  const handleRegister = (e) => {
    e.preventDefault(); // évite le rechargement de la page

    if (!signUpFirstname.trim() || !signUpUsername.trim() || !signUpPassword) {
      setError('Please fill in all fields');
      return;
    }

    fetch(process.env.NEXT_PUBLIC_BACKEND + '/users/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstname: signUpFirstname,
        username: signUpUsername,
        password: signUpPassword,
      }),
    })
      .then(response => response.json())
      .then(data => {
        if (data.result) {
          dispatch(login({ username: signUpUsername, token: data.token, firstname: data.firstname }));
          setSignUpFirstname('');
          setSignUpUsername('');
          setSignUpPassword('');
          closeModal();
          router.push('/home');
        } else {
          setError(data.error);
        }
      })
      .catch(() => setError('Server unreachable'));
  };

  return (
    <form className={styles.form} onSubmit={handleRegister}>
      <img src='/logo.png' alt='Logo' className={styles.logo} />
      <h2 className={styles.title}>Create your Hackatweet account</h2>
      <input className={styles.input} type='text' placeholder='Firstname' id='signupFirstname' autoFocus onChange={(e) => setSignUpFirstname(e.target.value)} value={signUpFirstname} />
      <input className={styles.input} type='text' placeholder='Username' id='signupUsername' onChange={(e) => setSignUpUsername(e.target.value)} value={signUpUsername} />
      <input className={styles.input} type='password' placeholder='Password' id='signupPassword' onChange={(e) => setSignUpPassword(e.target.value)} value={signUpPassword} />
      {error && <p className={styles.error}>{error}</p>}
      <button className={styles.button} type='submit'>Sign up</button>
    </form>
  );
}

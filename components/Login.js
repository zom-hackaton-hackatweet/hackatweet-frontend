import styles from '../styles/Login.module.css';
import { useState } from 'react';
import SignUp from './SignUp';
import SignIn from './SignIn';

export default function Login() {

const [openModal, setOpenModal] = useState(null);
    
  return (
    
    <main className={styles.container}>
      <div className={styles.left}>
        <img src='/logo.png' alt='Logo' className={styles.logowall}/>
      </div>
      <div className={styles.right}>
        <img src="/logo.png" alt="Logo" className={styles.logo} />
        <h1>See What's happening</h1>
        <h2>Join Hackatweet</h2>
        <button className={styles.signupBtn} onClick={() => setOpenModal ('SignUp')}>Sign up</button>
        <p>Already have an account ?</p>
        <button className={styles.signinBtn}  onClick={() => setOpenModal ('SignIn')}>Sign In</button>
      </div>
      {openModal && (
  <div className={styles.overlay} onClick={() => setOpenModal(null)}>
    <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
      <button onClick={() => setOpenModal(null)}>✕</button>
      {openModal === 'SignUp' ? <SignUp closeModal={() => setOpenModal(null)} /> : <SignIn closeModal={() => setOpenModal(null)} />}
    </div>
  </div>
)}
    </main>
  );
}
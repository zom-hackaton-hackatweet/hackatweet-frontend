import styles from '../styles/Login.module.css';
import { useState, useEffect } from 'react';
import SignUp from './SignUp';
import SignIn from './SignIn';

export default function Login() {
  const [openModal, setOpenModal] = useState(null); // null, 'SignUp' ou 'SignIn'

  const closeModal = () => setOpenModal(null);

  // Ferme la modale avec la touche Échap
  useEffect(() => {
    if (!openModal) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown); // nettoyage
  }, [openModal]);

  return (
    <main className={styles.container}>
      <div className={styles.left}>
        <img src='/logo.png' alt='Logo' className={styles.logowall} />
      </div>
      <div className={styles.right}>
        <img src='/logo.png' alt='Logo' className={styles.logo} />
        <h1>See What's happening</h1>
        <h2>Join Hackatweet</h2>
        <button className={styles.signupBtn} onClick={() => setOpenModal('SignUp')}>Sign up</button>
        <p>Already have an account ?</p>
        <button className={styles.signinBtn} onClick={() => setOpenModal('SignIn')}>Sign In</button>
      </div>

      {openModal && (
        // Clic sur le fond gris = fermeture
        <div className={styles.overlay} onClick={closeModal}>
          {/* stopPropagation : un clic dans la boîte ne ferme pas la modale */}
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <button className={styles.closeBtn} onClick={closeModal} aria-label='Close'>✕</button>
            {openModal === 'SignUp'
              ? <SignUp closeModal={closeModal} />
              : <SignIn closeModal={closeModal} />}
          </div>
        </div>
      )}
    </main>
  );
}

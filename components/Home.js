import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <main className={styles.container}>
      <div className={styles.left}>
        <img src='/wallgraff.jpg' alt='wallgraff' className={styles.wall}/>
      </div>
      <div className={styles.right}>
        <img src="/logo.png" alt="Logo" className={styles.logo} />
        <h1>See What's happening</h1>
        <h2>Join Hackatweet</h2>
        <button className={styles.signupBtn}>Sign up</button>
        <p>Already have an account ?</p>
        <button className={styles.signinBtn}>Sign In</button>
      </div>
    </main>
  );
}
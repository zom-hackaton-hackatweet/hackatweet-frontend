import { useState } from 'react';
import { useDispatch } from 'react-redux';
import {login} from '../reducers/user'

export default function SignIn({ closeModal }) {

  const dispatch = useDispatch()
  const [signInUsername, setSignInUsername] = useState('');
  const [signInPassword, setSignInPassword] = useState('');
  const [error, setError] = useState('');

  const handleConnection = () => {
    fetch(process.env.NEXT_PUBLIC_BACKEND + '/users/signin', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ username: signInUsername, password: signInPassword }),
})
  .then(response => response.json())
  .then(data => {
    if (data.result) {
            dispatch(login({ username: signInUsername, token: data.token }));
            setSignInUsername('');
            setSignInPassword('');
            closeModal();
    } else {
      setError(data.error);
    }
  });
  };

  return (
 <div>
      <p>Connect to Hackatweet</p>
      <input type='text' placeholder='Username' id='signinUsername' onChange={(e) =>setSignInUsername(e.target.value)} value={signInUsername} />
      <input type='password' placeholder='Password' id='signinPassword' onChange={(e) =>setSignInPassword(e.target.value)} value={signInPassword}  />
      {error && <p>{error}</p>}
      <button onClick={() => handleConnection()}>Connect</button>
    </div>
  );
}
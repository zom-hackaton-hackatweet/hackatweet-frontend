import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { login } from '../reducers/user';
import { useRouter } from 'next/router';

export default function SignUp({ closeModal }) {
  const dispatch = useDispatch()
  const [signUpFirstname, setSignUpFirstname] = useState('');
  const [signUpUsername, setSignUpUsername] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleRegister = () => {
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
            setSignUpUsername('');
            setSignUpPassword('');
            closeModal();
            router.push('/home');
        } else {
          setError(data.error);
        }
      });
  };

  return (
    <div>
      <p>Create your Hackatweet account</p>
      <input type='text' placeholder='Firstname' id='signupFirstname' onChange={(e) => setSignUpFirstname(e.target.value)} value={signUpFirstname} />
      <input type='text' placeholder='Username' id='signupUsername' onChange={(e) => setSignUpUsername(e.target.value)} value={signUpUsername} />
      <input type='password' placeholder='Password' id='signupPassword' onChange={(e) => setSignUpPassword(e.target.value)} value={signUpPassword} />
      {error && <p>{error}</p>}
      <button onClick={() => handleRegister()}>Sign up</button>
    </div>
  );
}

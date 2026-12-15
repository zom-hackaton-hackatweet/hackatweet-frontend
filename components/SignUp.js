import { useState } from 'react';

export default function SignUp() {
  const [signUpFirstname, setSignUpFirstname] = useState('');
  const [signUpUsername, setSignUpUsername] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [error, setError] = useState('');

  const handleRegister = () => {
    fetch('http://localhost:3000/users/signup', {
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
          // enregistrer l'utilisateur + rediriger (à faire)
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

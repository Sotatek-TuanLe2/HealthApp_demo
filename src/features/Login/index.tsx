import React from 'react';

import './style.scss';
import useLogin from './useLogin';

const LoginContainer: React.FC = () => {
  const { username, setUsername, handleSubmit } = useLogin();

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Log in</h2>

        <label htmlFor="username">Your name</label>
        <input
          id="username"
          type="text"
          placeholder="Input your name"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <button type="submit" disabled={!username.trim()}>Log in</button>
      </form>
    </div>
  );
};

export default LoginContainer;

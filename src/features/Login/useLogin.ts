import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../common/constants';

type UseLoginReturn = {
  username: string;
  setUsername: React.Dispatch<React.SetStateAction<string>>;
  handleSubmit: (e: React.FormEvent) => void;
};

const useLogin = (): UseLoginReturn => {
  const navigate = useNavigate();

  const [username, setUsername] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!username.trim()) {
      alert('Username cannot be empty');
      return;
    }

    const encoder = new TextEncoder();
    const data = encoder.encode(username);
    crypto.subtle.digest('SHA-256', data).then((hashBuffer) => {
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
      localStorage.setItem('access_token', hashHex);
      navigate(ROUTES.MY_PAGE);
    });
  };

  return {
    username,
    setUsername,
    handleSubmit,
  };
};

export default useLogin;

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuiz } from '../context/QuizContext';

const LoginScreen = () => {
  const [inputUsername, setInputUsername] = useState('');
  const { setUsername, resetQuizState } = useQuiz();
  const navigate = useNavigate();

  const handleStartQuiz = (e) => {
    e.preventDefault();
    if (inputUsername.trim()) {
      resetQuizState(); // Pastikan state lama dihapus saat mulai baru
      setUsername(inputUsername.trim());
      navigate('/quiz');
    } else {
      alert('Nama pengguna harus diisi!');
    }
  };

  const savedState = localStorage.getItem('quizState');
  const showResume = savedState && JSON.parse(savedState).questions.length > 0;
  const resumedUsername = showResume ? JSON.parse(savedState).username : '';

  const handleResume = () => {
    // loadQuizState dipanggil di App.jsx, jadi kita hanya perlu navigasi
    navigate('/quiz');
  };

  return (
    <div className="container login-container">
      <h1>Selamat Datang di Kuis React!</h1>
      <form onSubmit={handleStartQuiz}>
        <label htmlFor="username" style={{ display: 'block', marginBottom: '5px' }}>
            Masukkan Nama Anda:
        </label>
        <input
          id="username"
          type="text"
          value={inputUsername}
          onChange={(e) => setInputUsername(e.target.value)}
          placeholder="Nama Pengguna"
        />
        <button type="submit">Mulai Baru</button>
      </form>

      {showResume && (
        <button 
            onClick={handleResume} 
            style={{ backgroundColor: '#28a745', marginTop: '10px' }}
        >
            Lanjutkan Kuis ({resumedUsername})
        </button>
      )}
    </div>
  );
};

export default LoginScreen;
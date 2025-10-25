import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useQuiz } from './context/QuizContext';

import LoginScreen from './pages/LoginScreen';
import QuizScreen from './pages/QuizScreen';
import ResultScreen from './pages/ResultScreen';

function App() {
    const { loadQuizState, username } = useQuiz();

    // Panggil load state dari localStorage saat aplikasi pertama kali dimuat
    useEffect(() => {
        loadQuizState();
    }, [loadQuizState]);

    return (
        <Router>
            <Routes>
                <Route path="/" element={<LoginScreen />} />
                <Route path="/quiz" element={username ? <QuizScreen /> : <Navigate to="/" />} />
                <Route path="/result" element={<ResultScreen />} />
                {/* Tambahkan rute default atau error handling jika diperlukan */}
            </Routes>
        </Router>
    );
}

export default App;
import { useQuiz } from '../context/QuizContext';
import { useNavigate } from 'react-router-dom';

const ResultScreen = () => {
    const { username, questions, userAnswers, resetQuizState } = useQuiz();
    const navigate = useNavigate();

    // Logika Penghitungan Skor
    const correctAnswers = userAnswers.filter(answer => {
        const question = questions[answer.questionIndex];
        // OpenTDB mengirim jawaban benar sebagai string, kita perlu membandingkan
        // dengan jawaban yang dikirim user (yang sudah di-decode)
        const decoder = document.createElement("textarea");
        decoder.innerHTML = question.correct_answer;
        
        return answer.answer === decoder.value;
    }).length;

    const totalQuestions = questions.length;
    const totalAnswered = userAnswers.length;
    const incorrectAnswers = totalAnswered - correctAnswers;
    const skippedQuestions = totalQuestions - totalAnswered;

    const handleNewQuiz = () => {
        resetQuizState();
        navigate('/');
    };

    // Tampilan Error/Redirect
    if (totalQuestions === 0) {
        return (
            <div className="container">
                <h2>Tidak ada hasil kuis yang ditemukan.</h2>
                <button onClick={() => navigate('/')}>Kembali ke Login</button>
            </div>
        );
    }


    return (
        <div className="container">
            <h1>🎉 Hasil Kuis {username} 🎉</h1>
            
            <div style={{ marginTop: '30px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
                <p><strong>Total Soal:</strong> {totalQuestions}</p>
                <p><strong>Soal Dijawab:</strong> {totalAnswered}</p>
                <p><strong>Soal Tidak Dijawab/Terlewat:</strong> {skippedQuestions}</p>
                
                <hr style={{ margin: '15px 0' }} />
                
                <h2 style={{ color: '#28a745' }}>Jawaban Benar: {correctAnswers}</h2>
                <h2 style={{ color: '#dc3545' }}>Jawaban Salah: {incorrectAnswers}</h2>
            </div>

            <button 
                onClick={handleNewQuiz} 
                style={{ width: '100%', padding: '15px', marginTop: '30px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
            >
                Mulai Kuis Baru
            </button>
        </div>
    );
};

export default ResultScreen;
import { useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuiz } from '../context/QuizContext';
import Question from '../components/Question';
import Header from '../components/Header';

const QuizScreen = () => {
    const { 
        questions, 
        currentQuestionIndex, setCurrentQuestionIndex,
        fetchQuestions, 
        isQuizActive, setIsQuizActive,
        timeLeft, setTimeLeft,
        userAnswers, setUserAnswers,
        saveQuizState,
    } = useQuiz();
    
    const navigate = useNavigate();

    // Fungsi untuk menutup kuis
    const finishQuiz = useCallback(() => {
        setIsQuizActive(false);
        saveQuizState(); // Simpan state terakhir sebelum pindah
        navigate('/result'); 
    }, [setIsQuizActive, navigate, saveQuizState]);


    // 1. Mengambil Soal & Status Kuis
    useEffect(() => {
        if (questions.length === 0) {
            // Jika mulai baru, fetch data
            fetchQuestions().then(q => {
                if (q && q.length > 0) {
                    setIsQuizActive(true);
                }
            });
        } else {
            // Jika resume (soal sudah ada), langsung aktifkan kuis
            setIsQuizActive(true);
        }
    }, [questions.length, fetchQuestions, setIsQuizActive]);


    // 2. Logika Timer & Resume Kuis (Perbaikan Bug Infinite Loop)
    useEffect(() => {
        let timerId;
        
        // Loop ini HANYA JALAN jika kuis aktif dan waktu > 0
        if (isQuizActive && timeLeft > 0) {
            timerId = setInterval(() => {
                setTimeLeft(prevTime => prevTime - 1);
                // saveQuizState(); // !!! BARIS INI DIHAPUS UNTUK FIX INFINITE LOOP !!!
            }, 1000);
        }
        
        // Waktu habis, tutup kuis
        if (timeLeft === 0 && isQuizActive) {
            finishQuiz();
        }

        // Cleanup: Hentikan timer dan simpan state terakhir sebelum unmount/refresh
        return () => {
            clearInterval(timerId);
            if (isQuizActive) {
                saveQuizState(); // Simpan state di sini, di cleanup function!
            }
        };
    }, [isQuizActive, timeLeft, finishQuiz, setTimeLeft, saveQuizState]);


    // 3. Logika Menjawab Soal (Poin 1f)
    const handleAnswer = (answer) => {
        // Simpan jawaban pengguna
        setUserAnswers(prevAnswers => [
            ...prevAnswers,
            { 
                questionIndex: currentQuestionIndex, 
                answer, 
                isCorrect: answer === questions[currentQuestionIndex].correct_answer 
            }
        ]);

        const nextIndex = currentQuestionIndex + 1;

        if (nextIndex < questions.length) {
            setCurrentQuestionIndex(nextIndex);
            saveQuizState(); // Simpan state setelah pindah soal
        } else {
            finishQuiz();
        }
    };

    // Tampilan Loading atau Error
    if (questions.length === 0 || !isQuizActive) {
        return <div className="container">{questions.length === 0 ? "Memuat soal..." : "Kuis Tidak Aktif."}</div>;
    }
    if (currentQuestionIndex >= questions.length) {
        finishQuiz();
        return <div className="container">Mengalihkan ke halaman hasil...</div>; 
    }
    
    const currentQuestion = questions[currentQuestionIndex];

    return (
        <div className="container quiz-container">
            <Header />
            
            <p style={{ textAlign: 'right', fontWeight: 'bold' }}>
                Soal {currentQuestionIndex + 1} dari {questions.length}
            </p>

            <Question 
                questionData={currentQuestion}
                onAnswer={handleAnswer}
            />
        </div>
    );
};

export default QuizScreen;
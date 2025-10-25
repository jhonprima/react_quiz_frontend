import { createContext, useState, useContext, useCallback } from 'react';

const QuizContext = createContext();

// Fungsi bantuan untuk mengacak array
const shuffleArray = (array) => {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
};

const API_URL = 'https://opentdb.com/api.php?amount=10&type=multiple'; // 10 soal

export const QuizProvider = ({ children }) => {
    // --- State Kuis Utama ---
    const [username, setUsername] = useState('');
    const [questions, setQuestions] = useState([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [userAnswers, setUserAnswers] = useState([]);
    const [timeLeft, setTimeLeft] = useState(60); 
    const [isQuizActive, setIsQuizActive] = useState(false);
    const [isFinished, setIsFinished] = useState(false);

    // Fungsi untuk mengambil soal dari API
    const fetchQuestions = useCallback(async () => {
        try {
            const response = await fetch(API_URL);
            const data = await response.json();
            
            if (data.response_code !== 0) {
                 console.error('API Error: No results or invalid parameters');
                 return [];
            }

            const processedQuestions = data.results.map(q => {
                const answers = [...q.incorrect_answers, q.correct_answer];
                return { ...q, all_answers: shuffleArray(answers) };
            });

            setQuestions(processedQuestions);
            return processedQuestions;
        } catch (error) {
            console.error('Gagal mengambil soal:', error);
            return [];
        }
    }, []);

    // Poin 1h: Mekanisme Resume Kuis - Load
    const loadQuizState = useCallback(() => {
        const savedState = localStorage.getItem('quizState');
        if (savedState) {
            const state = JSON.parse(savedState);
            // Jangan load isQuizActive=true, biar QuizScreen yang mengatur aktivasi
            setUsername(state.username || '');
            setQuestions(state.questions || []);
            setCurrentQuestionIndex(state.currentQuestionIndex || 0);
            setUserAnswers(state.userAnswers || []);
            setTimeLeft(state.timeLeft || 60);
            // setIsQuizActive(state.isQuizActive || false); // Dihapus untuk menghindari loop di QuizScreen
        }
    }, []);

    // Poin 1h: Mekanisme Resume Kuis - Save
    const saveQuizState = useCallback(() => {
        const stateToSave = {
            username,
            questions,
            currentQuestionIndex,
            userAnswers,
            timeLeft,
        };
        localStorage.setItem('quizState', JSON.stringify(stateToSave));
        // console.log("State Saved:", stateToSave);
    }, [username, questions, currentQuestionIndex, userAnswers, timeLeft]);


    const resetQuizState = useCallback(() => {
        localStorage.removeItem('quizState');
        setUsername('');
        setQuestions([]);
        setCurrentQuestionIndex(0);
        setUserAnswers([]);
        setTimeLeft(60);
        setIsQuizActive(false);
        setIsFinished(false);
    }, []);

    const value = {
        username, setUsername,
        questions, setQuestions,
        currentQuestionIndex, setCurrentQuestionIndex,
        userAnswers, setUserAnswers,
        timeLeft, setTimeLeft,
        isQuizActive, setIsQuizActive,
        isFinished, setIsFinished,
        fetchQuestions,
        loadQuizState,
        saveQuizState,
        resetQuizState,
    };

    return (
        <QuizContext.Provider value={value}>
            {children}
        </QuizContext.Provider>
    );
};

export const useQuiz = () => useContext(QuizContext);
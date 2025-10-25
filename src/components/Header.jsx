import { useQuiz } from '../context/QuizContext';

const Header = () => {
    // Ambil username dan timeLeft dari QuizContext
    const { username, timeLeft } = useQuiz();

    // Fungsi untuk memformat detik menjadi MM:SS
    const formatTime = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        const pad = (num) => String(num).padStart(2, '0');
        return `${pad(minutes)}:${pad(remainingSeconds)}`;
    };

    return (
        <header style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            paddingBottom: '15px', 
            borderBottom: '2px solid #eee',
            alignItems: 'center' 
        }}>
            {/* Bagian Kiri: Nama Pengguna */}
            <div style={{ display: 'flex', alignItems: 'center', color: '#444' }}>
                <span style={{ marginRight: '8px', fontSize: '1.2em' }}>👤</span>
                <div style={{ fontWeight: '600' }}>{username}</div>
            </div>
            
            {/* Bagian Kanan: Timer */}
            <div style={{ 
                fontWeight: 'bold', 
                padding: '5px 10px',
                borderRadius: '5px',
                // Tentukan warna berdasarkan sisa waktu (merah jika <= 10 detik)
                backgroundColor: timeLeft <= 10 ? '#ffdddd' : '#e9f5ff',
                color: timeLeft <= 10 ? 'red' : '#007bff',
                border: `1px solid ${timeLeft <= 10 ? 'red' : '#007bff'}`
            }}>
                ⏰ Waktu: {formatTime(timeLeft)}
            </div>
        </header>
    );
};

export default Header;
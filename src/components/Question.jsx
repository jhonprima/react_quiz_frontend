import React from 'react';

const Question = ({ questionData, onAnswer }) => {
    // PENTING: OpenTDB menggunakan entitas HTML (&amp;, &#039;), perlu di-decode
    const decodeHTML = (html) => {
        const txt = document.createElement("textarea");
        txt.innerHTML = html;
        return txt.value;
    }

    // Pastikan questionData ada sebelum mencoba merender
    if (!questionData) return <div>Memuat Soal...</div>;

    return (
        <div className="question-card">
            
            {/* Kontainer Soal Utama dengan Styling Tambahan */}
            <div style={{ 
                padding: '25px', 
                marginBottom: '20px', 
                border: '2px solid #007bff', /* Border warna biru */
                borderRadius: '10px', 
                backgroundColor: '#f7fbff' /* Latar belakang biru muda */
            }}>
                <p style={{ 
                    margin: 0, 
                    fontSize: '1.4em', 
                    fontWeight: '600', 
                    color: '#333' 
                }}>
                    {decodeHTML(questionData.question)}
                </p>
                {/* Tampilkan kategori dan kesulitan sebagai info tambahan */}
                <small style={{ color: '#888', marginTop: '10px', display: 'block' }}>
                    Kategori: {decodeHTML(questionData.category)} | Kesulitan: {questionData.difficulty}
                </small>
            </div>
            
            <h4 style={{ marginBottom: '15px', color: '#555' }}>Pilih Jawaban:</h4>

            {/* Grid Opsi Jawaban */}
            <div className="options-grid">
                {questionData.all_answers.map((answer, index) => (
                    <button 
                        key={index}
                        // Pastikan yang dikirim ke handleAnswer adalah string jawaban yang sudah di-decode
                        onClick={() => onAnswer(decodeHTML(answer))} 
                        className="option-button"
                    >
                        {decodeHTML(answer)}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default Question;
// 1. Klavye tuşuna basıldığında ses çalma ve animasyon
window.addEventListener('keydown', function(e) {
    // Basılan tuşun keyCode değerine sahip audio ve key elementlerini seç
    const audio = document.querySelector(`audio[data-key="${e.keyCode}"]`);
    const key = document.querySelector(`.key[data-key="${e.keyCode}"]`);
    
    // Eğer eşleşen bir audio elementi yoksa, fonksiyonu durdur
    if (!audio) return; 
    
    // Sesi başa sar, böylece tuşa art arda basıldığında ses tekrar çalar
    audio.currentTime = 0; 
    audio.play();
    
    // İlgili tuşun görsel elementine 'playing' class'ını ekleyerek animasyonu başlat
    key.classList.add('playing');
});

// 2. Animasyon bittiğinde 'playing' class'ını kaldırma
function removeTransition(e) {
    // 'playing' class'ını kaldırarak görseli eski haline getir
    this.classList.remove('playing');
}

// 3. Tüm tuş elementlerini seçme ve animasyon bitişini dinleme
const keys = document.querySelectorAll('.key');
// Her bir tuş için 'transitionend' (animasyon bitişi) olayını dinle ve removeTransition fonksiyonunu çalıştır
keys.forEach(key => key.addEventListener('transitionend', removeTransition));

// 4. Fare ile tıklama olayını dinleme
keys.forEach(key => {
    key.addEventListener('click', function() {
        // Tıklanan elementin 'data-key' değerini al
        const keyCode = this.getAttribute('data-key');
        // Bu değere sahip audio elementini seç
        const audio = document.querySelector(`audio[data-key="${keyCode}"]`);
        
        // Eğer eşleşen bir audio elementi yoksa, fonksiyonu durdur
        if (!audio) return;
        
        // Sesi başa sar ve çal
        audio.currentTime = 0;
        audio.play();
        
        // Tıklanan elemente 'playing' class'ını ekle
        this.classList.add('playing');
    });
});

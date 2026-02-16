function unlockLove() {
    const pass = document.getElementById("password").value;
    const music = document.getElementById("bg-music");

    // التحقق من كلمة المرور
    if (pass === "wadha") {
        document.getElementById("login-screen").style.display = "none";
        document.getElementById("secret-content").style.display = "block";
        
        // محاولة تشغيل الموسيقى تلقائياً
        music.play().catch(e => console.log("Auto-play blocked, interaction required."));
        
        // تشغيل تأثير القلوب المتساقطة
        setInterval(createHeart, 300);
    } else {
        document.getElementById("error-msg").style.display = "block";
    }
}

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart-falling');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 2 + 's';
    heart.style.opacity = Math.random();
    document.getElementById('hearts-container').appendChild(heart);
    
    // إزالة القلب من الصفحة بعد انتهاء حركته
    setTimeout(() => { heart.remove(); }, 5000);
}
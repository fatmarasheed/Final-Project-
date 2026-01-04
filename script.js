// زر "قل مرحباً!"
const helloButton = document.getElementById("hello-btn");
if (helloButton) {
  helloButton.addEventListener("click", function () {
    alert("سعيدة جداً بزيارتك لموقعي 💗");
  });
}

// زر رجوع للأعلى
const toTopBtn = document.getElementById("to-top");
if (toTopBtn) {
  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      toTopBtn.classList.add("show");
    } else {
      toTopBtn.classList.remove("show");
    }
  });

  toTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// نموذج التواصل (بس رسالة تأكيد بسيطة)
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("تم إرسال رسالتك (تجريبياً) ✅ يمكنك لاحقاً ربط النموذج بنظام حقيقي.");
    contactForm.reset();
  });
}

// تأثير الكتابة المتحركة تحت الاسم
const typingSpan = document.getElementById("typing-text");

if (typingSpan) {
  const phrases = [
    "محللة بيانات مهتمة بتحويل الأرقام إلى قصص.",
    "أستخدم البيانات لدعم اتخاذ القرار.",
    "أحب تصميم لوحات معلومات تفاعلية."
  ];

  let phraseIndex = 0;
  let charIndex = 0;

  function type() {
    const current = phrases[phraseIndex];
    if (charIndex < current.length) {
      typingSpan.textContent += current.charAt(charIndex);
      charIndex++;
      setTimeout(type, 90);
    } else {
      setTimeout(erase, 1500);
    }
  }

  function erase() {
    const current = phrases[phraseIndex];
    if (charIndex > 0) {
      typingSpan.textContent = current.substring(0, charIndex - 1);
      charIndex--;
      setTimeout(erase, 60);
    } else {
      phraseIndex = (phraseIndex + 1) % phrases.length;
      setTimeout(type, 300);
    }
  }

  // نفرغ النص الافتراضي أول شيء ثم نبدأ الأنيميشن
  typingSpan.textContent = "";
  type();
}

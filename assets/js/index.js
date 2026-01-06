// Устанавливаем конечную дату и время таймера
  const endTime = new Date("2026-01-09T23:59:00").getTime(); // ISO формат: YYYY-MM-DDTHH:MM:SS

  const countdownElement = document.getElementById('countdown');

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = endTime - now;

    if (distance <= 0) {
      countdownElement.innerHTML = "Акция завершена";
      clearInterval(timerInterval);
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    countdownElement.innerHTML = 
      (days > 0 ? days + "д " : "") +
      String(hours).padStart(2,'0') + ":" +
      String(minutes).padStart(2,'0') + ":" +
      String(seconds).padStart(2,'0');
  }

  updateCountdown(); // сразу при загрузке страницы
  const timerInterval = setInterval(updateCountdown, 1000); // обновляем каждую секунду



  const hero = new Swiper('.swiper-hero', {
    spaceBetween: 0,
    loop:true,
    centeredSlides: true,
    slideToClickedSlide: true, 
    breakpoints: {
      0: {
        slidesPerView: 1.8,
      },
      576: {
        slidesPerView: 2.99,
      },
    },
  });


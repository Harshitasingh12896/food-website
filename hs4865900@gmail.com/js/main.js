document.addEventListener("DOMContentLoaded", () => {
  const slider = document.getElementById('popularSlider');
  const leftArrow = document.getElementById('leftArrow');
  const rightArrow = document.getElementById('rightArrow');

  function getCardWidth() {
    const card = document.querySelector('.slide');
    const style = window.getComputedStyle(card);
    const margin = parseFloat(style.marginLeft) + parseFloat(style.marginRight);
    return card.offsetWidth + margin;
  }

  leftArrow.addEventListener('click', () => {
    const scrollAmount = getCardWidth() * 3;
    slider.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  });

  rightArrow.addEventListener('click', () => {
    const scrollAmount = getCardWidth() * 3;
    slider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  });
});


  // video togger button 
  const modal = document.getElementById('dishModal');
const openBtn = document.getElementById('requestDishBtn');
const cancelBtn = document.getElementById('cancelBtn');
const submitBtn = document.getElementById('submitBtn');

openBtn.addEventListener('click', () => {
  modal.style.display = 'flex';
});

cancelBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

submitBtn.addEventListener('click', (e) => {
  e.preventDefault(); // Prevent actual form submit
  modal.style.display = 'none';
});

const video = document.getElementById('promoVideo');
const playIcon = document.getElementById('playIcon');

video.addEventListener('click', toggleVideo);
playIcon.addEventListener('click', toggleVideo);

function toggleVideo() {
  if (video.paused) {
    video.play();
    playIcon.classList.add('hidden');
  } else {
    video.pause();
    playIcon.classList.remove('hidden');
  }
}

// JS: Form Validation -->

 document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const msgElement = document.getElementById('formMessage');

    if (name && email && message) {
      msgElement.textContent = "Thanks for contacting us! We'll get back to you shortly.";
      msgElement.style.color = "green";
      this.reset();
    } else {
      msgElement.textContent = "Please fill in all fields.";
      msgElement.style.color = "red";
    }
  });




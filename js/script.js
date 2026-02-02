let historyStack = [];

function goTo(id) {
  const current = document.querySelector('.screen.active');
  if (current) {
    historyStack.push(current.id);
    current.classList.remove('active');
  }

  document.getElementById(id).classList.add('active');
}

function goBack() {
  const previous = historyStack.pop();
  if (!previous) return;

  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.remove('active');
  });

  document.getElementById(previous).classList.add('active');
}

function moveNo(){
  const noBtn = document.getElementById('no');
  const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
  const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
  noBtn.style.position = 'absolute';
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;

  noBtn.textContent = ["No 😒", "Definitely No 😒", "Absolutely Not 😒", "No Way 😒", "So Mean 😒", "You just hate me 😒", "I'm telling my mom 😒"][Math.floor(Math.random() * 7)];
}
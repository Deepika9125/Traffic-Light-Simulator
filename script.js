function startSequence() {
  const red = document.getElementById('red');
  const yellow = document.getElementById('yellow');
  const green = document.getElementById('green');

  let i = 0;
  const sequence = [
    () => { red.classList.add('active'); yellow.classList.remove('active'); green.classList.remove('active'); },
    () => { red.classList.remove('active'); yellow.classList.add('active'); green.classList.remove('active'); },
    () => { red.classList.remove('active'); yellow.classList.remove('active'); green.classList.add('active'); }
  ];

  sequence[i++]();
  const interval = setInterval(() => {
    sequence[i % 3]();
    i++;
    if (i > 10) clearInterval(interval); // stops after few cycles
  }, 2000);
}

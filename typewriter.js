
  const words = [
    "let's conquer it all",
    "let's do what's best",
    "let's turn the page",
    "let's break the wall",
  ];
  let i = 0;
  let j = 0;
  let isDeleting = false;
  const span = document.getElementById('typewriter');
  const typingSpeed = 120;
  const deletingSpeed = 60;
  const holdTime = 1500; 

  function typeEffect() {
    const currentWord = words[i];

    if (!isDeleting) {
      span.textContent = currentWord.substring(0, j++);
      if (j === currentWord.length + 1) {
        isDeleting = true;
        setTimeout(typeEffect, holdTime);
        return;
      }
    } else {
      span.textContent = currentWord.substring(0, j--);
      if (j < 0) {
        isDeleting = false;
        i = (i + 1) % words.length;
      }
    }

    setTimeout(typeEffect, isDeleting ? deletingSpeed : typingSpeed);
  }

  typeEffect();


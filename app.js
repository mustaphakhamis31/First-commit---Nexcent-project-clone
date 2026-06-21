document.querySelectorAll('.carousel').forEach(carousel => {
  const slides = carousel.querySelectorAll('.slide-show');
  const nextBtn = carousel.querySelector('.next');
  const prevBtn = carousel.querySelector('.prev');
  const prevBtnA = carousel.querySelector('.prev-a');
  let index = 0;

function showSlide(i) {
  slides.forEach( s => s.classList.remove('active'));
  slides[i].classList.add('active');
}

 nextBtn.addEventListener('click',() =>{
    index = (index + 1) % slides.length;
    showSlide(index);
})

prevBtnA.addEventListener('click',() =>{
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
})

    prevBtn.addEventListener('click',() =>{
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
})
}


);

    



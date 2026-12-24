var cards = document.querySelectorAll('.project-card');
var modal = document.getElementById('modal');
var closeBtn = document.getElementById('close-btn');

var modalImg = document.getElementById('modal-img');
var modalTitle = document.getElementById('modal-title');
var modalDesc = document.getElementById('modal-desc');

for (var i = 0; i < cards.length; i++) {
  cards[i].addEventListener('click', function() {
    var imgSrc = this.querySelector('img').src;
    var title = this.getAttribute('data-title');
    var desc = this.getAttribute('data-desc');

    modalImg.src = imgSrc;
    modalTitle.textContent = title;
    modalDesc.textContent = desc;

    modal.classList.add('active');
  });
}

closeBtn.addEventListener('click', function() {
  modal.classList.remove('active');
});

modal.addEventListener('click', function(event) {
  if (event.target === modal) {
    modal.classList.remove('active');
  }
});

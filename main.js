var projects = document.querySelectorAll('.project-feature');

for (var i = 0; i < projects.length; i++) {
  setupGallery(projects[i]);
}

function setupGallery(project) {
  var track = project.querySelector('.image-track');
  var slides = project.querySelectorAll('.slide');
  var prevBtn = project.querySelector('.prev-btn');
  var nextBtn = project.querySelector('.next-btn');
  var counter = project.querySelector('.slide-counter');

  var currentIndex = 0;
  var totalSlides = slides.length;

  function updateGallery() {
    track.style.transform = 'translateX(-' + (currentIndex * 100) + '%)';
    counter.textContent = (currentIndex + 1) + ' / ' + totalSlides;
  }

  prevBtn.addEventListener('click', function() {
    currentIndex--;
    if (currentIndex < 0) {
      currentIndex = totalSlides - 1;
    }
    updateGallery();
  });

  nextBtn.addEventListener('click', function() {
    currentIndex++;
    if (currentIndex >= totalSlides) {
      currentIndex = 0;
    }
    updateGallery();
  });

  // Set initial counter accurately
  updateGallery();
}

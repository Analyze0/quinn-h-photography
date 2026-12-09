const gallery = document.getElementById('gallery');
const loader = document.getElementById('loader');
const overlay = document.getElementById('overlay');
const previewImg = document.getElementById('preview-image');
const previewCaption = document.getElementById('preview-caption');

const photoDescriptions = {
  '1.jpg': 'Main Control Room',
  '2.jpg': 'Main Control Room',
  '3.jpg': 'Main Control Room',
  '4.jpg': 'Main Control Room',
  '5.jpg': 'Abandoned in Place - Main Control Room',
  '6.jpg': 'Hallway',
  '7.jpg': 'Bridge',
  '8.jpg': 'Radio Room',
  '9.jpg': 'Coffee Makers Powered by Water Heated by the Nuclear Reactor',
  '10.jpg': 'Operating Room - Hospital',
  '11.jpg': 'Operating Room - Hospital',
  '12.jpg': 'Autoclave in Operating Room - Hospital',
  '13.jpg': 'Patient Beds - Hospital',
  '14.jpg': 'Radio Room',
  '15.jpg': 'Bridge',
  '16.jpg': 'Cafe',
  '17.jpg': 'Cabin',
  '18.jpg': 'Steam Turbines',
  '19.jpg': 'Barber Shop'
};

const images = Array.from({ length: 13 }, (_, index) => `${index + 1}.jpg`);
for (let index = images.length - 1; index > 0; index--) {
  const randomIndex = Math.floor(Math.random() * (index + 1));
  [images[index], images[randomIndex]] = [images[randomIndex], images[index]];
}

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !overlay.hidden) {
    closePreview();
  } else if (event.key === 'ArrowRight' && !overlay.hidden) {
    const nextIndex = (currentIndex + 1) % images.length;
    const nextImage = gallery.querySelector(`img[src="images/${encodeURIComponent(images[nextIndex])}"]`);
    if (nextImage) {
      const description = photoDescriptions[images[nextIndex]] || '';
      showPreview(nextImage, description);
      currentIndex = nextIndex;
    }
  } else if (event.key === 'ArrowLeft' && !overlay.hidden) {
    const prevIndex = (currentIndex - 1 + images.length) % images.length;
    const prevImage = gallery.querySelector(`img[src="images/${encodeURIComponent(images[prevIndex])}"]`);
    if (prevImage) {
      const description = photoDescriptions[images[prevIndex]] || '';
      showPreview(prevImage, description);
      currentIndex = prevIndex;
    }
  }
});

document.getElementById('right-button').addEventListener('click', () => {
  if (!overlay.hidden) {
    const nextIndex = (currentIndex + 1) % images.length;
    const nextImage = gallery.querySelector(`img[src="images/${encodeURIComponent(images[nextIndex])}"]`);
    if (nextImage) {
      const description = photoDescriptions[images[nextIndex]] || '';
      showPreview(nextImage, description);
      currentIndex = nextIndex;
    }
  }
});

document.getElementById('left-button').addEventListener('click', () => {
  if (!overlay.hidden) {
    const prevIndex = (currentIndex - 1 + images.length) % images.length;
    const prevImage = gallery.querySelector(`img[src="images/${encodeURIComponent(images[prevIndex])}"]`);
    if (prevImage) {
      const description = photoDescriptions[images[prevIndex]] || '';
      showPreview(prevImage, description);
      currentIndex = prevIndex;
    }
  }
});


let randomImages = images.slice(0, 19);

let currentIndex = 0;
let loading = false;
const batchSize = 9;

function closePreview() {
  overlay.hidden = true;
  previewImg.src = '';
  previewCaption.textContent = '';
  previewCaption.hidden = true;
  
}

function showPreview(image, description) {
  previewImg.src = image.src;
  previewImg.alt = image.alt;
  previewCaption.textContent = description;
  previewCaption.hidden = !description;
  overlay.hidden = false;
}

overlay.addEventListener('click', event => {
  if (event.target === overlay || event.target.closest('.overlay-close')) {
    closePreview();
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !overlay.hidden) {
    closePreview();
  }
});

function loadNextBatch() {
  if (loading || currentIndex >= images.length) return;

  loading = true;
  loader.textContent = 'Loading photos…';
  const nextBatch = images.slice(currentIndex, currentIndex + batchSize);
  const imagePromises = nextBatch.map(filename => new Promise(resolve => {
    const image = new Image();
    const description = (photoDescriptions[filename] || '').trim();
    image.alt = description || 'plant2 project photograph';
    image.addEventListener('load', () => {
      image.classList.add('loaded');
      image.addEventListener('click', () => showPreview(image, description));
      resolve(image);
    }, { once: true });
    image.addEventListener('error', () => {
      console.error(`Could not load gallery image: ${filename}`);
      resolve(null);
    }, { once: true });
    image.src = `images/${encodeURIComponent(filename)}`;
  }));

  Promise.all(imagePromises).then(loadedImages => {
    const fragment = document.createDocumentFragment();
    loadedImages.filter(Boolean).forEach(image => fragment.appendChild(image));
    gallery.appendChild(fragment);
    currentIndex += nextBatch.length;
    loading = false;
    loader.textContent = currentIndex < images.length ? 'Scroll to load more photos' : 'All photos loaded';
    if (currentIndex < images.length && loader.getBoundingClientRect().top < window.innerHeight + 500) {
      loadNextBatch();
    }
  });
}

loadNextBatch();

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      loadNextBatch();
    }
  }, { rootMargin: '500px' });
  observer.observe(loader);
} else {
  window.addEventListener('scroll', () => {
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 500) {
      loadNextBatch();
    }
  });
}

document.addEventListener('contextmenu', event => event.preventDefault());

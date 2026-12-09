const gallery = document.getElementById('gallery');
const loader = document.getElementById('loader');
const overlay = document.getElementById('overlay');
const previewImg = document.getElementById('preview-image');
const previewCaption = document.getElementById('preview-caption');

const photoDescriptions = {
  '1.jpg': '',
  '2.jpg': 'Plant Entrance',
  '3.jpg': 'Boiler Hall',
  '4.jpg': 'Roof Of Boiler Hall',
  '5.jpg': '',
  '6.jpg': 'Section A-1',
  '7.jpg': 'Boiler Hall',
  '8.jpg': 'A-2 Section Turbine',
  '9.jpg': 'Decomissioned Control Room in A-2 Section',
  '10.jpg': 'Decomissioned Control Room in A-2 Section',
  '11.jpg': 'Decomissioned Control Room in A-2 Section',
  '12.jpg': 'Half Active Panel in A-1 Control Room',
  '13.jpg': 'Station A-1',
  '14.jpg': 'A-1 Turbine Hall',
  '15.jpg': 'Decomissioned Control Room in A-1 Section',
  '16.jpg': 'Decomissioned Control Room in A-1 Section',
  '17.jpg': 'Condensor in A-1 Section',
  '18.jpg': 'Diesel Generator',
  '19.jpg': 'Workers in the Reverse Osmosis Room',
  '20.jpg': 'Beneath the A-1 Turbine Hall',
  '21.jpg': 'Condensor in A-1 Section',
  '22.jpg': 'Out of service fire extinguisher below A-1 Turbine Hall',
  '23.jpg': 'Condensor Pit in A-1 Section',
  '24.jpg': 'Condensor Pit in A-1 Section',
  '25.jpg': 'Beneath A-2 Turbine Hall',
  '26.jpg': 'Remote switches for during an emergency',
  '27.jpg': 'Elevator Below the Boiler Hall',
  '28.jpg': 'Control Panel',
  '29.jpg': '',
  '30.jpg': 'Control Panel',
  '31.jpg': 'Old Boilers'
};

const images = Array.from({ length: 31 }, (_, index) => `${index + 1}.jpg`);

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


let randomImages = images.slice(0, 31);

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

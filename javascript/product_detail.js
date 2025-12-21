document.addEventListener('DOMContentLoaded', () => {
    const imagesData = localStorage.getItem('selectedProductImages');
    if (!imagesData) {
        console.error('No images found in localStorage');
        return;
    }
  
    let images = [];
    try {
        images = JSON.parse(imagesData);
    } catch (e) {
        console.error('Error parsing images:', e);
        return;
    }
    
    if (!Array.isArray(images) || images.length === 0) {
        console.error('Images array is empty');
        return;
    }
  
    const mainImg = document.getElementById('main-product-img');
    const thumbs = document.getElementById('thumbs');
    
    if (!mainImg || !thumbs) {
        console.error('Required HTML elements not found');
        return;
    }
  
    // Set first image
    mainImg.src = images[0];
    mainImg.onerror = () => console.error('Failed to load main image:', images[0]);
  
    // Create thumbnails
    thumbs.innerHTML = '';
    images.forEach((src, index) => {
        const img = document.createElement('img');
        img.src = src;
        img.className = 'thumb-img';
        img.alt = 'Product thumbnail ' + (index + 1);
        img.onerror = () => console.error('Failed to load thumbnail:', src);
  
        img.addEventListener('click', () => {
            mainImg.src = src;
        });
  
        thumbs.appendChild(img);
    });
});
  
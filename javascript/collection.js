// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    console.log('collection.js loaded');
    
    // Get all product images
    const productImages = document.querySelectorAll('.product-img');
    console.log(`Found ${productImages.length} product images`);
    
    productImages.forEach((img, index) => {
        console.log(`Image ${index}:`, img.src, img.dataset.images);
        
        // Make cursor pointer
        img.style.cursor = 'pointer';
        
        img.addEventListener('click', (e) => {
            e.stopPropagation();
            e.preventDefault();
            console.log('Image clicked:', img.src);
            
            // Get images from data attribute
            let images = [];
            if (img.dataset.images) {
                try {
                    images = JSON.parse(img.dataset.images);
                    console.log('Parsed images:', images);
                } catch (err) {
                    console.error('Error parsing images:', err);
                    images = [img.src];
                }
            } else {
                images = [img.src];
            }
            
            // Save to localStorage
            localStorage.setItem('selectedProductImages', JSON.stringify(images));
            console.log('Saved to localStorage:', images);
            
            // Redirect to product detail
            setTimeout(() => {
                window.location.href = 'product_detail.html';
            }, 100);
        });
    });
    
    // Also handle product links
    const productLinks = document.querySelectorAll('.product-link');
    productLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Get the image from the card
            const card = link.closest('.product-card');
            if (card) {
                const img = card.querySelector('.product-img');
                if (img) {
                    console.log('Link clicked, image found:', img.src);
                    
                    let images = [];
                    if (img.dataset.images) {
                        try {
                            images = JSON.parse(img.dataset.images);
                        } catch (err) {
                            images = [img.src];
                        }
                    } else {
                        images = [img.src];
                    }
                    
                    localStorage.setItem('selectedProductImages', JSON.stringify(images));
                    console.log('Saved via link:', images);
                    
                    setTimeout(() => {
                        window.location.href = 'product_detail.html';
                    }, 100);
                }
            }
        });
    });
});

  
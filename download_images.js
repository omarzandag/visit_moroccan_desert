const https = require('https');
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'public', 'images', 'destinations');
if (!fs.existsSync(dir)){
    fs.mkdirSync(dir, { recursive: true });
}

// Guaranteed real photos of Moroccan deserts, camels, and atlas mountains.
const images = [
    { name: 'hero-bg.jpg', url: 'https://images.unsplash.com/photo-1541295622800-d610738681e8?q=80&w=2670&auto=format&fit=crop' },
    { name: 'merzouga-1.jpg', url: 'https://images.unsplash.com/photo-1549880181-56a44cf4a9a5?w=800&q=80' },
    { name: 'merzouga-2.jpg', url: 'https://images.unsplash.com/photo-1628131343729-22a8ba3fb9f6?w=800&q=80' },
    { name: 'merzouga-3.jpg', url: 'https://images.unsplash.com/photo-1510465373659-33513dbf03ab?w=800&q=80' },
    
    { name: 'zagora-1.jpg', url: 'https://images.unsplash.com/photo-1534063223126-7ad251ce7c0e?w=800&q=80' }, 
    { name: 'zagora-2.jpg', url: 'https://images.unsplash.com/photo-1610476481617-6d2c4ea51167?w=800&q=80' }, 
    { name: 'zagora-3.jpg', url: 'https://images.unsplash.com/photo-1582207164964-1cb8184f981f?w=800&q=80' }, 
    
    { name: 'agafay-1.jpg', url: 'https://images.unsplash.com/photo-1573059523238-ebcb3e7d8253?w=800&q=80' },
    { name: 'agafay-2.jpg', url: 'https://images.unsplash.com/photo-1601614032731-155e8c2ecfb8?w=800&q=80' },
    { name: 'agafay-3.jpg', url: 'https://images.unsplash.com/photo-1542555314-e1d9d9bf6c16?w=800&q=80' }
];

let pending = images.length;

images.forEach(img => {
    const file = fs.createWriteStream(path.join(dir, img.name));
    
    function download(url) {
        https.get(url, response => {
            if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
                download(response.headers.location);
            } else {
                response.pipe(file);
                file.on('finish', () => {
                    file.close();
                    console.log('Downloaded', img.name);
                    pending--;
                    if (pending === 0) console.log('All downloads finished.');
                });
            }
        }).on('error', err => {
            console.error('Error downloading ' + img.name + ':', err.message);
            fs.unlink(path.join(dir, img.name), () => {});
        });
    }
    
    download(img.url);
});
console.log('Downloading images to ' + dir + '...');

@echo off
cd "public\images\destinations"

echo Downloading Hero Image...
curl.exe -s -A "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36" -L -o "hero-bg.jpg" "https://images.unsplash.com/photo-1541295622800-d610738681e8?q=80&w=2670&auto=format&fit=crop"

echo Downloading Merzouga Images...
curl.exe -s -A "Mozilla/5.0" -L -o "merzouga-1.jpg" "https://images.unsplash.com/photo-1549880181-56a44cf4a9a5?w=800&q=80"
curl.exe -s -A "Mozilla/5.0" -L -o "merzouga-2.jpg" "https://images.unsplash.com/photo-1628131343729-22a8ba3fb9f6?w=800&q=80"
curl.exe -s -A "Mozilla/5.0" -L -o "merzouga-3.jpg" "https://images.unsplash.com/photo-1510465373659-33513dbf03ab?w=800&q=80"

echo Downloading Zagora Images...
curl.exe -s -A "Mozilla/5.0" -L -o "zagora-1.jpg" "https://images.unsplash.com/photo-1534063223126-7ad251ce7c0e?w=800&q=80"
curl.exe -s -A "Mozilla/5.0" -L -o "zagora-2.jpg" "https://images.unsplash.com/photo-1610476481617-6d2c4ea51167?w=800&q=80"
curl.exe -s -A "Mozilla/5.0" -L -o "zagora-3.jpg" "https://images.unsplash.com/photo-1582207164964-1cb8184f981f?w=800&q=80"

echo Downloading Agafay Images...
curl.exe -s -A "Mozilla/5.0" -L -o "agafay-1.jpg" "https://images.unsplash.com/photo-1573059523238-ebcb3e7d8253?w=800&q=80"
curl.exe -s -A "Mozilla/5.0" -L -o "agafay-2.jpg" "https://images.unsplash.com/photo-1601614032731-155e8c2ecfb8?w=800&q=80"
curl.exe -s -A "Mozilla/5.0" -L -o "agafay-3.jpg" "https://images.unsplash.com/photo-1542555314-e1d9d9bf6c16?w=800&q=80"

echo Done.

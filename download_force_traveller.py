import urllib.request
import os
import ssl

ssl._create_default_https_context = ssl._create_unverified_context

url = "https://stimg.cardekho.com/images/carexteriorimages/630x420/Force/Traveller-3350/11317/1715758253163/front-left-side-47.jpg?tr=w-456"
path = r"C:\Users\adhit\Downloads\srptravels\public\vehicles\user-tempo-v4.jpg"

try:
    req = urllib.request.Request(url, headers={
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
        'Referer': 'https://www.cardekho.com/'
    })
    
    with urllib.request.urlopen(req) as response, open(path, 'wb') as out_file:
        data = response.read()
        out_file.write(data)
    print("Downloaded user-tempo-v4.jpg successfully")
except Exception as e:
    print(f"Failed: {e}")

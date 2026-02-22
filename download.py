import urllib.request
import os

images = {
    "sedan-final.jpg": "https://images.unsplash.com/photo-1533106497176-45ae19e68ba2?q=80&w=800",
    "suv-final.jpg": "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=800",
    "tempo-final.jpg": "https://images.unsplash.com/photo-1563223772-132d0baba400?q=80&w=800",
    "coach-final.jpg": "https://plus.unsplash.com/premium_photo-1661962360520-255d6b46b8bb?q=80&w=800",
    "bus-final.jpg": "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=800",
}

base_dir = r"C:\Users\adhit\Downloads\srptravels\public\vehicles"
os.makedirs(base_dir, exist_ok=True)

for name, url in images.items():
    path = os.path.join(base_dir, name)
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as response, open(path, 'wb') as out_file:
            data = response.read()
            out_file.write(data)
        print(f"Downloaded {name}")
    except Exception as e:
        print(f"Failed {name}: {e}")

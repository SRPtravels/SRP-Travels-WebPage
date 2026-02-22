import urllib.request
import os
import ssl

ssl._create_default_https_context = ssl._create_unverified_context

images = {
    "user-suv.jpg": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/2024_Toyota_Corolla_Cross_HEV_Premium_Luxury_%28Thailand%29_front_view_01.png/800px-2024_Toyota_Corolla_Cross_HEV_Premium_Luxury_%28Thailand%29_front_view_01.png",
    "user-tempo.jpg": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Force_Traveller.jpg/800px-Force_Traveller.jpg",
    "user-coach.jpg": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Ashok_Leyland_bus_Kerala.jpg/800px-Ashok_Leyland_bus_Kerala.jpg",
    "user-bus.jpg": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Volvo_B11R_Multi-axle_air-conditioned_sleeper_coach.jpg/800px-Volvo_B11R_Multi-axle_air-conditioned_sleeper_coach.jpg"
}

base_dir = r"C:\Users\adhit\Downloads\srptravels\public\vehicles"
os.makedirs(base_dir, exist_ok=True)

for name, url in images.items():
    path = os.path.join(base_dir, name)
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'})
        with urllib.request.urlopen(req) as response, open(path, 'wb') as out_file:
            data = response.read()
            out_file.write(data)
        print(f"Downloaded {name}")
    except Exception as e:
        print(f"Failed {name}: {e}")

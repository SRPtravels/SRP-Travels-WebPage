import os
import shutil
from PIL import Image

dir_path = r"C:\Users\adhit\.gemini\antigravity\brain\4c113136-f751-43ec-afc1-8d3f7c3d92eb"
dest = r"C:\Users\adhit\Downloads\srptravels\public\srp-logo-v3.jpg"

for f in os.listdir(dir_path):
    if f.startswith('media__') and (f.endswith('.png') or f.endswith('.jpg')):
        try:
            p = os.path.join(dir_path, f)
            with Image.open(p) as img:
                w, h = img.size
                if w == h and w > 150:
                    # Let's check center pixel color roughly, or just assume it is the 800x800 or 1024x1024 yellow logo.
                    img.convert('RGB')
                    r, g, b = img.getpixel((0, 0))[:3]
                    if r > 200 and g > 180 and b < 100: # Mostly yellow top left corner
                        print(f"Found yellow logo: {f}")
                        img.convert('RGB').save(dest)
                        print("Saved to public folder")
                        break
        except Exception as e:
            pass

import os
from PIL import Image

dir_path = r"C:\Users\adhit\.gemini\antigravity\brain\4c113136-f751-43ec-afc1-8d3f7c3d92eb"

for f in os.listdir(dir_path):
    if f.startswith('media__') and (f.endswith('.png') or f.endswith('.jpg')):
        try:
            p = os.path.join(dir_path, f)
            with Image.open(p) as img:
                print(f"{f}: {img.size}")
        except Exception as e:
            pass

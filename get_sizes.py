import os
from PIL import Image

dir_path = r"C:\Users\adhit\.gemini\antigravity\brain\4c113136-f751-43ec-afc1-8d3f7c3d92eb"
with open(r"C:\Users\adhit\Downloads\srptravels\sizes.txt", "w", encoding="utf-8") as f:
    for file in os.listdir(dir_path):
        if file.startswith('media') and (file.endswith('.png') or file.endswith('.jpg')):
            try:
                size = Image.open(os.path.join(dir_path, file)).size
                f.write(f"{file} {size}\n")
            except: pass

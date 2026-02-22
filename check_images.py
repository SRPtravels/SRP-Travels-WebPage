import os
from PIL import Image

dir_path = r"C:\Users\adhit\.gemini\antigravity\brain\4c113136-f751-43ec-afc1-8d3f7c3d92eb"
files = [
    "media__1771758776940.png",
    "media__1771759150672.jpg",
    "media__1771759218183.png",
    "media__1771759542582.png"
]

for f in files:
    try:
        p = os.path.join(dir_path, f)
        with Image.open(p) as img:
            print(f"{f}: {img.size} {img.mode}")
    except Exception as e:
        print(f"{f}: {e}")

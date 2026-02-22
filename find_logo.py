import os
from PIL import Image

dir_path = r"C:\Users\adhit\.gemini\antigravity\brain\4c113136-f751-43ec-afc1-8d3f7c3d92eb"

for file in os.listdir(dir_path):
    if file.startswith('media') and (file.endswith('.png') or file.endswith('.jpg')):
        try:
            p = os.path.join(dir_path, file)
            with Image.open(p) as img:
                img = img.convert('RGB')
                w, h = img.size
                
                # Check pixel in center of top-left quadrant (to avoid 'S' road)
                r, g, b = img.getpixel((w//4, h//4))
                
                print(f"{file} ({w}x{h}) - Color: r={r}, g={g}, b={b}")
        except Exception as e:
            pass

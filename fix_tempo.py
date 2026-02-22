import urllib.request
import os
import ssl

ssl._create_default_https_context = ssl._create_unverified_context

url = "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Force_Traveller.jpg/800px-Force_Traveller.jpg"
path = r"C:\Users\adhit\Downloads\srptravels\public\vehicles\user-tempo.jpg"

try:
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0 Safari/537.36'})
    with urllib.request.urlopen(req) as response, open(path, 'wb') as out_file:
        data = response.read()
        out_file.write(data)
    print("Downloaded user-tempo.jpg successfully")
except Exception as e:
    print(f"Failed: {e}")

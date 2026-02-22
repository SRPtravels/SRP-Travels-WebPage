import sys

file_path = r"C:\Users\adhit\Downloads\srptravels\src\app\layout.tsx"

with open(file_path, 'rb') as f:
    content = f.read()

# Remove null bytes and powershell utf16 appended garbage
content = content.replace(b'\x00', b'')
content = content.replace(b'\xff\xfe', b'')

with open(file_path, 'wb') as f:
    f.write(content)

print("Cleaned up layout.tsx")

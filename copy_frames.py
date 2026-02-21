import os
import shutil
import re

source_dir = r"c:\Users\Jed\Downloads\New folder (10)\ffffff-ezgif-474af9c3a48aa20a-webp-jpg"
dest_dir = r"d:\Thai Products Fermented Fish Sauce website\assets\images\frames"

# Ensure destination directory exists (and create it if it doesn't, though it should)
os.makedirs(dest_dir, exist_ok=True)

# List all files in the source directory
files = os.listdir(source_dir)

# Pattern to match the expected format 'frame_XYZ_delay-0.XXs.jpg'
pattern = re.compile(r"frame_(\d{3})_delay-[\d\.]+s\.jpg")

count = 0
for filename in files:
    match = pattern.match(filename)
    if match:
        frame_number = match.group(1)
        new_filename = f"frame_{frame_number}.jpg"
        
        src_path = os.path.join(source_dir, filename)
        dest_path = os.path.join(dest_dir, new_filename)
        
        # Copy and overwrite
        shutil.copy2(src_path, dest_path)
        count += 1

print(f"Successfully copied and renamed {count} frames from new folder.")

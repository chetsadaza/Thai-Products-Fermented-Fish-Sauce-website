import shutil
import sys
import os

try:
    print("Checking source files...")
    src_dir = r"C:\Users\Jed\.gemini\antigravity\brain\dcfbdf52-cc33-42e0-ab32-847eef9bfc09"
    dest_dir = r"d:\Thai Products Fermented Fish Sauce website\assets\images"
    
    files = {
        "media__1771648666486.jpg": "curry.jpg",
        "media__1771648666502.jpg": "som_tum.jpg",
        "media__1771648666530.jpg": "dipping_sauce.jpg"
    }

    print(f"Destination directory exists? {os.path.exists(dest_dir)}")

    for src_name, dest_name in files.items():
        src_path = os.path.join(src_dir, src_name)
        dest_path = os.path.join(dest_dir, dest_name)
        
        print(f"Copying {src_path} -> {dest_path}")
        print(f"Source exists: {os.path.exists(src_path)}")
        shutil.copyfile(src_path, dest_path)
        print("Success.")

except Exception as e:
    print(f"Error: {e}")

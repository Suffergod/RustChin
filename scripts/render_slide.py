import os
import sys
import subprocess
from PIL import Image

def render_html_to_png(html_rel_path, out_rel_path, width=1280, height=800):
    chrome_path = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
    abs_html = os.path.abspath(html_rel_path)
    url = 'file:///' + abs_html.replace(os.sep, '/')
    abs_out = os.path.abspath(out_rel_path)

    os.makedirs(os.path.dirname(abs_out), exist_ok=True)

    # Use exact 1280,800 window-size so headless Chrome never shifts RTL layouts
    cmd = [
        chrome_path,
        '--headless=new',
        f'--screenshot={abs_out}',
        f'--window-size={width},{height}',
        '--hide-scrollbars',
        '--force-device-scale-factor=1',
        url
    ]
    subprocess.run(cmd, check=True)

    im = Image.open(abs_out)
    if im.size != (width, height):
        im = im.crop((0, 0, width, height))
        im.save(abs_out, 'PNG')

    print(f"Rendered {out_rel_path} ({im.size[0]}x{im.size[1]})")

if __name__ == '__main__':
    html = sys.argv[1]
    out = sys.argv[2]
    w = int(sys.argv[3]) if len(sys.argv) > 3 else 1280
    h = int(sys.argv[4]) if len(sys.argv) > 4 else 800
    render_html_to_png(html, out, w, h)

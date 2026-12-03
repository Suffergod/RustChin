import os
import subprocess
import shutil
from pathlib import Path
from PIL import Image

ASSETS_DIR = Path("promo_assets")
ASSETS_DIR.mkdir(exist_ok=True)

# 1. Copy existing clean high-res assets
shutil.copy("screenshots/popup_light_clean_rgba.png", ASSETS_DIR / "popup_light_clean.png")
shutil.copy("screenshots/popup_dark_clean_rgba.png", ASSETS_DIR / "popup_dark_clean.png")
shutil.copy("icons/circleicon128.png", ASSETS_DIR / "rustchin_icon_128.png")
shutil.copy("icons/squareicon128.png", ASSETS_DIR / "rustchin_square_128.png")

# Copy the 5 reference slides
for i in range(1, 6):
    src = f"screenshots/slide{i}_photoshop_grade.png"
    if os.path.exists(src):
        shutil.copy(src, ASSETS_DIR / f"slide_{i}_reference_1280x800.png")

# Find Chrome
chrome_path = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
if not os.path.exists(chrome_path):
    chrome_path = r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe"

svg_files = [
    ("popup/icons/LightCircleLogo.svg", "rustchin_logo_light_vector.png", "#ffffff"),
    ("popup/icons/DarkCircleLogo.svg", "rustchin_logo_dark_vector.png", "transparent"),
    ("icons/chatgpt.svg", "ai_icon_chatgpt.png", "transparent"),
    ("icons/claude.svg", "ai_icon_claude.png", "transparent"),
    ("icons/gemini.svg", "ai_icon_gemini.png", "transparent"),
    ("icons/deepseek.svg", "ai_icon_deepseek.png", "transparent"),
    ("icons/copilot.svg", "ai_icon_copilot.png", "transparent"),
    ("icons/perplexity.svg", "ai_icon_perplexity.png", "transparent"),
    ("icons/poe.svg", "ai_icon_poe.png", "transparent"),
    ("icons/notebooklm.svg", "ai_icon_notebooklm.png", "transparent"),
]

html_template = """<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body {{
      margin: 0;
      padding: 0;
      width: 512px;
      height: 512px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: {bg};
    }}
    svg {{
      width: 440px;
      height: 440px;
    }}
  </style>
</head>
<body>
  {svg_content}
</body>
</html>
"""

temp_html = ASSETS_DIR / "_temp.html"

for svg_rel, png_name, bg in svg_files:
    if os.path.exists(svg_rel):
        with open(svg_rel, "r", encoding="utf-8") as f:
            svg_content = f.read()
        # strip xml declaration if present
        if "<?xml" in svg_content:
            svg_content = svg_content[svg_content.find("<svg"):]

        rendered_html = html_template.format(bg=bg, svg_content=svg_content)
        with open(temp_html, "w", encoding="utf-8") as f:
            f.write(rendered_html)

        out_png = ASSETS_DIR / png_name
        cmd = [
            chrome_path,
            "--headless=new",
            "--disable-gpu",
            "--hide-scrollbars",
            "--window-size=512,512",
            "--force-device-scale-factor=1",
            f"--screenshot={out_png.resolve()}",
            temp_html.resolve().as_uri()
        ]
        subprocess.run(cmd, check=True)
        # Crop to exact 512x512 if needed
        im = Image.open(out_png)
        if im.size != (512, 512):
            im = im.crop((0, 0, 512, 512))
            im.save(out_png)
        print(f"Rendered: {png_name} (512x512)")

if temp_html.exists():
    temp_html.unlink()

print("All assets exported successfully to promo_assets/")

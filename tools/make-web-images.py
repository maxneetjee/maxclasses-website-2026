"""Make the small web copies of a photo that the site's pages use.

    python3 tools/make-web-images.py images/rankers/2027/name-college.jpg

Writes name-college-400.webp and name-college-800.webp beside the original
(480 and 900 for faculty photos), upright and without camera or location data,
then prints the <img> tag to paste into the page. Needs Pillow: pip install pillow
"""
import io
import os
import sys

from PIL import Image, ImageCms, ImageOps

for path in sys.argv[1:]:
    im = ImageOps.exif_transpose(Image.open(path))
    icc = im.info.get("icc_profile")
    if icc:
        im = ImageCms.profileToProfile(
            im, ImageCms.ImageCmsProfile(io.BytesIO(icc)),
            ImageCms.createProfile("sRGB"), outputMode="RGB")
    im = im.convert("RGB")
    made = []
    for width in (480, 900) if "faculty/" in path else (400, 800):
        small = im
        if im.width > width:
            small = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
        name = f"{os.path.splitext(path)[0]}-{width}.webp"
        small.save(name, "WEBP", quality=78, method=6)
        made.append((name, small.size))
        if im.width <= width:
            break
    (first, (w, h)) = made[0]
    srcset = ", ".join(f"{n} {s[0]}w" for n, s in made)
    print(f'<img src="{first}" srcset="{srcset}" sizes="(max-width: 720px) 46vw, 190px" '
          f'width="{w}" height="{h}" alt="NAME — MBBS COLLEGE, NEET YEAR" loading="lazy" />')

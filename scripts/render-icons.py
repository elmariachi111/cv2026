#!/usr/bin/env python3
"""
render-icons.py: favicons and the vCard photo, from committed source images.

  src-assets/pfp.png   -> public/favicon.ico        (16/32/48, cropped to the face)
                          public/apple-touch-icon.png (180, full image)
                          public/icon-192.png         (192, full image)
  public/portrait.jpg  -> public/assets/portrait-vcard.jpg (256, embedded in the .vcf)

Run after changing either source:  python3 scripts/render-icons.py
"""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"

# the face: small icons drop the jacket so the eyes still read at 16 px
FACE_BOX = (40, 10, 320, 290)


def main() -> None:
    pfp = Image.open(ROOT / "src-assets" / "pfp.png").convert("RGB")
    face = pfp.crop(FACE_BOX)

    face.save(PUBLIC / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
    for name, size in (("apple-touch-icon.png", 180), ("icon-192.png", 192)):
        pfp.resize((size, size), Image.LANCZOS).save(PUBLIC / name, optimize=True)

    portrait = Image.open(PUBLIC / "portrait.jpg").convert("RGB")
    portrait.resize((256, 256), Image.LANCZOS).save(
        PUBLIC / "assets" / "portrait-vcard.jpg", "JPEG", quality=78, optimize=True
    )
    print("wrote favicon.ico, apple-touch-icon.png, icon-192.png, assets/portrait-vcard.jpg")


if __name__ == "__main__":
    main()

# The pictures of the Android app from the same drawings as on the iPhone.
# python3 android/pictures.py  →  app/src/main/res/{mipmap,drawable}-*
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter
import math
ROOT = Path(__file__).resolve().parent.parent
RES = ROOT / 'android/app/src/main/res'
SIZES = {'mdpi': 1, 'hdpi': 1.5, 'xhdpi': 2, 'xxhdpi': 3, 'xxxhdpi': 4}
sign = Image.open(ROOT / 'appstore/logo/znak.png').convert('RGBA')
icon = Image.open(ROOT / 'appstore/logo/ikona.png').convert('RGB')

def put(picture, kind, name, size, **more):
    for word, k in SIZES.items():
        place = RES / f'{kind}-{word}'
        place.mkdir(parents=True, exist_ok=True)
        w, h = (round(size[0] * k), round(size[1] * k))
        picture.resize((w, h), Image.LANCZOS).save(place / f'{name}.webp', quality=92, method=6, **more)

# The launcher cuts the icon to its own shape: a circle, a square, a drop. The whole
# sign has to fit in the middle circle of 66 of the 108 units.
def centred(part, side=1296, share=.60):
    out = Image.new('RGBA', (side, side))
    w = round(side * share)
    out.alpha_composite(part.resize((w, w), Image.LANCZOS), ((side - w) // 2,) * 2)
    return out
put(centred(sign), 'mipmap', 'ic_front', (108, 108))
# The deep blue behind it, taken from the edge of the present icon.
back = Image.new('RGB', (432, 432))
middle, edge = (16, 48, 104), icon.getpixel((6, 6))
for y in range(432):
    for x in range(432):
        t = min(1, math.hypot(x - 216, y - 190) / 270)
        back.putpixel((x, y), tuple(round(a + (b - a) * t) for a, b in zip(middle, edge)))
put(back, 'mipmap', 'ic_back', (108, 108))

# One colour: the themed icon of Android 13 and the sign on a notification. The ball
# is its white panels, so it stays a ball in 24 dots as well.
def flat(line=None):
    side = 1024
    grey = sign.resize((side, side), Image.LANCZOS)
    r, g, b, a = grey.split()
    light = grey.convert('L').filter(ImageFilter.GaussianBlur(3)).point(lambda v: 255 if v > 105 else 0)
    out = Image.new('RGBA', (side, side), (255, 255, 255, 0))
    mask = Image.new('L', (side, side))
    mask.paste(light, mask=a)
    # The ring and the point are not white in the picture, so they are taken whole.
    whole = Image.new('L', (side, side))
    draw = ImageDraw.Draw(whole)
    draw.rectangle((0, 0, side, side), fill=255)
    c, r0 = side * (350 + 8) / 716, side * 272 / 716
    draw.ellipse((c - r0, c - r0, c + r0, c + r0), fill=0)
    mask.paste(a, mask=whole)
    out.putalpha(mask)
    return out
one = flat()
put(centred(one), 'mipmap', 'ic_one', (108, 108))
put(one, 'drawable', 'note', (24, 24))

# The logo of the first screen and of the empty widget, the stadium of the widget.
logo = Image.open(ROOT / 'ios/Assets.xcassets/Logo.imageset/Logo@3x.png').convert('RGBA')
width = 230
put(logo, 'drawable', 'logo', (width, round(width * logo.height / logo.width)))
flat_dir = RES / 'drawable-nodpi'
flat_dir.mkdir(exist_ok=True)
Image.open(ROOT / 'ios/Widget/Assets.xcassets/Stadium.imageset/Stadium.jpg').convert('RGB').save(flat_dir / 'stadium.webp', quality=84, method=6)
# The splash screen of Android 12 shows a picture in a circle of two thirds.
put(centred(sign, share=.56), 'drawable', 'splash', (288, 288))
print('ok', logo.size)

#!/usr/bin/env python3
"""Regenerates og-image.png (1200x630, shown when a page link is shared). Needs: pip install pillow"""
from PIL import Image, ImageDraw, ImageFont
W, H = 1200, 630
img = Image.new('RGB', (W, H), '#0F4C8A')
px = img.load()
for y in range(H):                      # soft vertical gradient
    for x in range(W):
        t = (x / W * 0.5 + y / H * 0.5)
        px[x, y] = (int(15 + 11 * t), int(76 + 26 * t), int(138 + 46 * t))
d = ImageDraw.Draw(img)
F = '/usr/share/fonts/truetype/dejavu/'
big = ImageFont.truetype(F + 'DejaVuSerif-Bold.ttf', 84)
mid = ImageFont.truetype(F + 'DejaVuSans.ttf', 38)
small = ImageFont.truetype(F + 'DejaVuSans-Bold.ttf', 30)
d.rounded_rectangle((80, 90, 176, 186), 26, fill='#FFFFFF')          # logo mark: cross
d.rectangle((116, 108, 140, 168), fill='#0F4C8A'); d.rectangle((98, 126, 158, 150), fill='#0F4C8A')
d.text((80, 250), 'Care Associate', font=big, fill='#FFFFFF')
d.text((80, 365), 'Non-medical hospital assistance', font=mid, fill='#E6F0FB')
d.text((80, 417), 'for patients and families', font=mid, fill='#E6F0FB')
d.rounded_rectangle((80, 505, 700, 565), 30, fill='#FFFFFF')
d.text((110, 519), 'Call +91 89220 96699', font=small, fill='#0F4C8A')
d.text((730, 519), 'careassociate.in', font=small, fill='#FFFFFF')
img.save('og-image.png', optimize=True)

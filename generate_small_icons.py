"""
Generates icons/icon16.png and icons/icon32.png, used beside the extension's
right-click menu item. icon128.png is unreadable that small, so these keep only
the amber "UTC" on the dark rounded square, drawn pixel by pixel to stay sharp.
"""

from PIL import Image, ImageDraw

BG_DARK = (13, 13, 13, 255)
AMBER   = (255, 171, 0, 255)

UTC = [
    'X..X.XXXXX..XXX',
    'X..X...X...X...',
    'X..X...X...X...',
    'X..X...X...X...',
    'X..X...X...X...',
    'X..X...X...X...',
    '.XX....X....XXX',
]
LEFT = 0.5  # the letters are 15 px wide, so centre them on the 32 px grid
TOP  = 4.5

base = Image.new('RGBA', (32, 32), (0, 0, 0, 0))
draw = ImageDraw.Draw(base)
draw.rounded_rectangle([0, 0, 31, 31], radius=5, fill=BG_DARK)
for y, row in enumerate(UTC):
    for x, cell in enumerate(row):
        if cell == 'X':
            px, py = round((x + LEFT) * 2), round((y + TOP) * 2)
            draw.rectangle([px, py, px + 1, py + 1], fill=AMBER)
base.save('icons/icon32.png')

small = Image.new('RGBA', (16, 16), (0, 0, 0, 0))
draw  = ImageDraw.Draw(small)
draw.rounded_rectangle([0, 0, 15, 15], radius=2, fill=BG_DARK)
for y, row in enumerate(UTC):
    for x, cell in enumerate(row):
        if cell == 'X':
            small.putpixel((x, y + 4), AMBER)
small.save('icons/icon16.png')

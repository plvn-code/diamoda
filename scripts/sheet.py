import sys, os, glob
from PIL import Image, ImageDraw
src, outp, cols, tw = sys.argv[1], sys.argv[2], 10, 170
files = [l.strip() for l in open(sys.argv[3])] if len(sys.argv) > 3 else []
th = int(tw*1.25)
per = cols*7
for s in range(0, len(files), per):
    chunk = files[s:s+per]; rows = (len(chunk)+cols-1)//cols
    sheet = Image.new('RGB', (cols*tw, rows*(th+14)), 'white'); d = ImageDraw.Draw(sheet)
    for i, f in enumerate(chunk):
        im = Image.open(os.path.join(src, f)).convert('RGB'); im.thumbnail((tw, th))
        x, y = (i % cols)*tw, (i//cols)*(th+14)
        sheet.paste(im, (x, y)); d.text((x+2, y+th+1), f[:26], fill='black')
    sheet.save(f"{outp}_{s//per:02d}.jpg", quality=72)
print(len(files))

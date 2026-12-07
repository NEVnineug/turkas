"""Оптимізує вихідні зображення в WebP кількох розмірів.
Використання: python3 tools/images.py <тека_з_оригіналами> src/assets/img
"""
import sys, os, json
from PIL import Image, ImageOps

SRC, OUT = sys.argv[1], sys.argv[2]
# name: (file, crop box ratio or None, widths)
JOBS = {
  'oksana-turkas':          ('image_6487327.jpg', None, [640, 988]),
  'oksana-turkas-portrait': ('image_6487327.jpg', (0.17, 0.0, 0.83, 1.0), [480, 652]),
  'scales':                 ('spector-3.jpg', None, [800, 1439]),
  'themis':                 ('spector-4-1.jpg', None, [800, 1439]),
  'desk':                   ('Your-Personal-Injury-Lawyer.jpg', None, [800, 1475]),
  'family':                 ('service1.jpg', None, [480, 900]),
  'military':               ('a5893c9-266.-2023-10-10t180527.jpg', None, [480, 755]),
  'consultation':           ('yurydychna-konsultatsiya-lviv-1.jpg', None, [480, 948]),
  'contracts':              ('service3.jpg', None, [480, 1000]),
  'civil':                  ('service4.jpg', None, [480, 1000]),
  'commercial':             ('service5.jpg', None, [480, 1000]),
  'administrative':         ('service6.jpg', None, [480, 694]),
  'criminal':               ('service7-1.jpg', None, [480, 600]),
  'echr':                   ('service8.jpg', None, [480, 1000]),
  'inheritance':            ('service9.jpg', None, [480, 800]),
  'business':               ('10-1024x542.jpg', None, [480, 1024]),
  'pricing':                ('vartist-poslug-1.jpg', None, [480, 800]),
  'news-echr':              ('1645275028366.jpg', None, [480, 960]),
  'news-quarantine':        ('karantyn-1.jpg', None, [480, 960]),
  'news-constitution':      ('16.jpg', None, [448]),
  'news-amnesty':           ('17.jpg', None, [480, 660]),
  'news-songs':             ('18.jpg', None, [480, 598]),
}
os.makedirs(OUT, exist_ok=True)
manifest = {}
for name, (f, crop, widths) in JOBS.items():
    im = ImageOps.exif_transpose(Image.open(os.path.join(SRC, f))).convert('RGB')
    if crop:
        w, h = im.size
        im = im.crop((int(crop[0]*w), int(crop[1]*h), int(crop[2]*w), int(crop[3]*h)))
    out = []
    for wd in widths:
        wd = min(wd, im.size[0])
        r = im.resize((wd, round(im.size[1]*wd/im.size[0])), Image.LANCZOS)
        fn = f'{name}-{wd}.webp'
        r.save(os.path.join(OUT, fn), 'WEBP', quality=78, method=6)
        out.append({'src': fn, 'w': r.size[0], 'h': r.size[1]})
    manifest[name] = out
json.dump(manifest, open(os.path.join(OUT, 'manifest.json'), 'w'), indent=1)
print(sum(os.path.getsize(os.path.join(OUT, x)) for x in os.listdir(OUT))//1024, 'KB total')

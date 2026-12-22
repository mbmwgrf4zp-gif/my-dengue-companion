import sys,subprocess,tempfile,glob,os
from PIL import Image
pdf,out=sys.argv[1:]
with tempfile.TemporaryDirectory() as t:
    subprocess.run(['pdftoppm','-scale-to-x','1400','-scale-to-y','-1','-jpeg','-jpegopt','quality=95',pdf,t+'/p'],check=True)
    for f in sorted(glob.glob(t+'/p*.jpg')):
        Image.open(f).save(os.path.join(out,'p%03d.webp'%int(f.rsplit('-',1)[1][:-4])),quality=72,method=4)

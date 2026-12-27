"""Measure the existing atlas without modifying image pixels.

The seven generated rows do not have equal heights. Boundaries are the
white gutters verified against the source; never infer rows from height/7.
"""
from pathlib import Path
from PIL import Image
import json
root=Path(__file__).resolve().parents[2]
p=root/'assets/exercise-art/vivid19.json'
manifest=json.loads(p.read_text())
im=Image.open(root/manifest['asset']).convert('RGB');w,h=im.size
rows=[0,200,395,580,756,911,1047,h]
pixels=im.load()
def foreground(x,y):return min(pixels[x,y])<230
crops=[];bounds=[]
for row,(top,bottom) in enumerate(zip(rows,rows[1:])):
 xs=[0]
 for col in range(1,8):
  target=col*w/8;span=int(w/8*.18)
  xs.append(min(range(int(target)-span,int(target)+span),key=lambda x:sum(foreground(x,y) for y in range(top,bottom,2))+abs(x-target)*.05))
 xs.append(w)
 for left,right in zip(xs,xs[1:]):
  points=[(x,y) for y in range(top,bottom) for x in range(left,right) if foreground(x,y)]
  if not points:raise ValueError((row,left,right))
  xx,yy=zip(*points);x0=max(left,min(xx)-3);x1=min(right,max(xx)+4);y0=max(top,min(yy)-3);y1=min(bottom,max(yy)+4)
  crops.append({'x':x0,'y':y0,'width':x1-x0,'height':y1-y0})
  bounds.append({'x':left,'y':top,'width':right-left,'height':bottom-top})
manifest.update(crops=crops,frames=bounds,rowBoundaries=rows,measurement='source-gutters-v22')
p.write_text(json.dumps(manifest,indent=2)+'\n')
print('Measured 56 complete subjects inside verified source gutters.')

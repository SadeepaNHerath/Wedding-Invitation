"""Draw the line ornaments used on the invitation sheets. No external artwork."""
from pathlib import Path
from math import sin, cos, pi, degrees
out=Path(__file__).resolve().parents[1]/"public"/"stationery"
out.mkdir(parents=True,exist_ok=True)
def path(d,extra=""):
    return f'<path d="{d}" {extra}/>'
def circle(x,y,r):
    return f'<circle cx="{x:.2f}" cy="{y:.2f}" r="{r:.2f}"/>'
def flower(x,y,r,n=8):
    s=""
    for i in range(n):
        a=360*i/n
        s+=f'<g transform="translate({x} {y}) rotate({a})">'+path(f'M 0 0 Q {-r*.65:.2f} {-r*.65:.2f} 0 {-r:.2f} Q {r*.65:.2f} {-r*.65:.2f} 0 0')+'</g>'
    return s+circle(x,y,r*.14)
def leaf(x,y,angle,size):
    return f'<g transform="translate({x} {y}) rotate({angle})">'+path(f'M 0 0 Q {-size*.65:.2f} {-size*.45:.2f} 0 {-size:.2f} Q {size*.65:.2f} {-size*.45:.2f} 0 0 M 0 0 L 0 {-size*.85:.2f}')+'</g>'
def save(name,body,box="0 0 120 120"):
    (out/(name+".svg")).write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{box}" fill="none" stroke="#93764c" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round">{body}</svg>')
sprig=path('M 12 112 C 36 85 67 57 108 15 M 32 88 Q 23 60 15 49 M 55 64 Q 60 34 56 22 M 74 45 Q 94 43 106 37')
for x,y,a,s in [(24,98,-55,20),(33,88,48,23),(43,77,-55,20),(51,68,50,22),(63,56,-45,19),(75,44,48,17),(87,32,-34,15),(23,65,-43,14),(57,38,30,14)]:
    sprig+=leaf(x,y,a,s)
for x,y,r in [(15,48,8),(56,21,9),(108,15,9),(107,37,7)]:
    sprig+=flower(x,y,r)
save("ivory-sprig",sprig)
royal=""
for r in [14,18,26,29]:
    royal+=circle(60,60,r)
for i in range(16):
    a=2*pi*i/16
    x=60+31*cos(a);y=60+31*sin(a)
    royal+=f'<g transform="translate({x:.2f} {y:.2f}) rotate({360*i/16+90})">'+path('M -3 0 Q -8 -10 0 -17 Q 8 -10 3 0')+'</g>'
royal+=flower(60,60,12,10)
save("royal-rosette",royal)
lotus=path('M 11 76 Q 34 93 60 84 Q 86 93 109 76 M 21 86 Q 60 105 99 86 M 60 84 Q 35 63 60 19 Q 85 63 60 84 M 60 84 Q 25 76 30 35 Q 55 44 60 84 M 60 84 Q 95 76 90 35 Q 65 44 60 84 M 60 84 Q 20 85 12 53 Q 40 53 60 84 M 60 84 Q 100 85 108 53 Q 80 53 60 84 M 60 80 Q 53 51 60 29 M 56 79 Q 41 59 35 44 M 64 79 Q 79 59 85 44')
save("lotus-flower",lotus)

"""Generate the original, scalable illustrations used by the invitation themes."""
from pathlib import Path
import math, random
random.seed(18)
out=Path(__file__).resolve().parents[1]/'public'/'illustrations'
out.mkdir(parents=True,exist_ok=True)
def svg(body,defs=''):
 return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 620"><defs>{base}{defs}</defs>{body}</svg>'
def path(d,fill='none',stroke='none',sw=1,extra=''):
 return f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" {extra}/>'
def circle(x,y,r,c,extra=''):
 return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}" {extra}/>'
def group(s,t='',extra=''):
 return f'<g transform="{t}" {extra}>{s}</g>'
def rect(x,y,w,h,c,extra=''):
 return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{c}" {extra}/>'
base='''<linearGradient id="gold" x1="0" y1="0" x2=".85" y2="1"><stop stop-color="#f6dda0"/><stop offset=".22" stop-color="#b08746"/><stop offset=".45" stop-color="#ecd395"/><stop offset=".7" stop-color="#93703c"/><stop offset="1" stop-color="#d7ad61"/></linearGradient>
<linearGradient id="wood" x2=".8" y2="1"><stop stop-color="#a36b3c"/><stop offset=".3" stop-color="#704021"/><stop offset=".65" stop-color="#492719"/><stop offset="1" stop-color="#85502a"/></linearGradient>
<linearGradient id="silk" x2="1" y2=".15"><stop stop-color="#633144"/><stop offset=".16" stop-color="#a45a66"/><stop offset=".28" stop-color="#743447"/><stop offset=".45" stop-color="#b46b72"/><stop offset=".62" stop-color="#733347"/><stop offset=".83" stop-color="#994e5d"/><stop offset="1" stop-color="#592b3b"/></linearGradient>
<linearGradient id="ivory" x2=".8" y2="1"><stop stop-color="#fff5d8"/><stop offset=".45" stop-color="#e6d5ac"/><stop offset=".74" stop-color="#c6ad80"/><stop offset="1" stop-color="#f5e9ca"/></linearGradient>
<linearGradient id="skin" x2="1" y2=".6"><stop stop-color="#b7794e"/><stop offset=".4" stop-color="#dba578"/><stop offset=".8" stop-color="#a96c48"/><stop offset="1" stop-color="#814b35"/></linearGradient>
<linearGradient id="water" x2=".2" y2="1"><stop stop-color="#d7d7bb"/><stop offset=".35" stop-color="#9fae94"/><stop offset=".7" stop-color="#6f8b79"/><stop offset="1" stop-color="#506e62"/></linearGradient>
<linearGradient id="pad" x2="1" y2="1"><stop stop-color="#aebc83"/><stop offset=".42" stop-color="#879e65"/><stop offset=".8" stop-color="#607c51"/><stop offset="1" stop-color="#4e6b49"/></linearGradient>
<linearGradient id="petal" x2=".35" y2="1"><stop stop-color="#f8e4ce"/><stop offset=".28" stop-color="#e6b4aa"/><stop offset=".65" stop-color="#c9828d"/><stop offset="1" stop-color="#a95d76"/></linearGradient>
<filter id="paper"><feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="3" stitchTiles="stitch"/></filter>
<filter id="wash"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" stitchTiles="stitch"/></filter>'''
def rosette(x,y,r=10):
 s=''
 for i in range(8):
  s+=group(path(f'M0 0 Q{-r*.6} {-r*.65} 0 {-r} Q{r*.6} {-r*.65} 0 0Z','url(#gold)','#76522c',.7),f'rotate({i*45})')
 return group(s+circle(0,0,r*.25,'#d5af63'),f'translate({x} {y})')
def carving(x,y,w,h):
 s=rect(x,y,w,h,'url(#wood)','stroke="#3f2516" stroke-width="2"')
 s+=rect(x+5,y+5,w-10,h-10,'none','stroke="#c38d4a" stroke-width="2"')
 s+=rect(x+10,y+10,w-20,h-20,'none','stroke="#67401f" stroke-width="2"')
 return s
def column(x,top,bottom,wide=33):
 s=rect(x-wide/2,top,wide,bottom-top,'url(#wood)','stroke="#50321d" stroke-width="1.5"')
 for k in range(5):
  xx=x-wide*.38+k*wide*.19
  s+=path(f'M{xx} {top+15} Q{xx-3} {(top+bottom)/2} {xx} {bottom-13}','none','#bd8b4d',.8)
 for yy in [top,top+7,bottom-15,bottom-7]:
  s+=rect(x-wide*.68,yy,wide*1.36,5,'url(#gold)')
 for yy in range(int(top+26),int(bottom-20),23):
  s+=path(f'M{x} {yy-5} q-8 5 0 10 q8 -5 0 -10Z','none','#d2a25c',1)
 return s
def drape(x,y,flip=1):
 s=path('M0 0 H130 C112 32 85 53 40 64 Q47 124 22 194 L0 201Z','url(#silk)','#633647',1.5)
 for i in range(8):
  s+=path(f'M{12+i*14} 1 Q{12+i*10} 43 32 60 Q{15+i*2} 107 {8+i*2} 186','none','#d79591',.8,'opacity=".6"')
 s+=path('M12 59 Q28 72 44 62 L44 69 Q26 77 12 66Z','url(#gold)','#806036',1)
 return group(s,f'translate({x} {y}) scale({flip} 1)')
def person(x,y,bride=False,scale=1):
 # Profile, fabric, jewelry and hair are separately layered.
 s=''
 s+=path('M-18 157 Q-24 186 -32 211 L26 211 Q18 184 15 157Z','url(#ivory)','#9c8059',1.3)
 if bride:
  s+=path('M-17 74 Q-29 103 -24 136 L-39 208 Q-6 219 34 207 L17 132 Q24 97 12 76Z','url(#ivory)','#9c8059',1.5)
  s+=path('M-18 80 Q-6 100 20 124 L17 144 Q-7 121 -24 100Z','url(#gold)','#ac8c57',1)
  for i in range(7):
   s+=path(f'M{-15+i*4} 136 Q{-21+i*6} 173 {-30+i*9} 204','none','#bba47a',.8)
  s+=path('M-15 23 Q-28 25 -24 48 Q-31 60 -26 80 Q-17 90 -8 81 L-3 43Z','#34251d','#5a3928',1)
  s+=circle(-22,55,8,'#3c291f')
  for i in range(6):s+=circle(-27+i*2,57+i%2*3,2.3,'#f5e4bb')
 else:
  s+=path('M-20 72 Q-32 95 -25 133 L-24 166 Q0 172 23 165 L19 126 Q30 94 15 73Z','url(#ivory)','#93734d',1.5)
  s+=path('M-21 143 Q0 151 22 140 L24 151 Q1 161 -24 154Z','url(#gold)','#886438',1)
  s+=path('M-10 80 L0 102 L10 79 M0 102 V140','none','#ab8e5e',1.2)
  for yy in range(103,140,9):s+=circle(1,yy,1.8,'#a27d3e')
 # neck, face and profile
 s+=path('M-9 56 L-10 77 Q0 85 12 74 L9 51Z','url(#skin)','#98623e',1)
 s+=path('M-14 28 Q-18 45 -11 57 Q-3 68 9 58 L13 48 L19 44 L14 39 Q17 20 2 19 Q-10 18 -14 28Z','url(#skin)','#925b39',1)
 s+=path('M4 37 Q8 35 12 38 M7 40 l4 0 M8 51 q4 2 7 -1','none','#583826',1)
 if not bride:
  s+=path('M-17 36 Q-21 18 -9 12 Q6 7 18 20 L15 30 Q1 25 -13 35Z','url(#gold)','#79562a',1.5)
  s+=path('M-19 22 Q-10 7 2 7 Q18 9 19 21 L14 26 Q-1 21 -16 30Z','url(#ivory)','#9c7a45',1)
  s+=rosette(11,21,5)
 else:
  s+=path('M-16 33 Q-16 13 2 15 Q14 15 15 27 Q1 21 -12 36Z','#3d281f')
  s+=circle(-9,48,3,'url(#gold)')+path('M-9 51 l-3 8 4 4 3 -5Z','url(#gold)')
  s+=path('M-12 71 Q-2 90 13 73','none','#b39248',2.5)
 # arms and hands
 s+=path('M-20 79 Q-32 92 -30 119 Q-26 133 -10 141 L18 145 L21 137 L-5 130 L-16 116 L-11 88Z','url(#ivory)','#9b8057',1.1)
 s+=path('M16 79 Q27 88 26 107 L35 126 L27 132 Q11 118 9 101Z','url(#ivory)','#9b8057',1)
 s+=path('M17 137 Q26 133 32 139 Q37 143 29 147 L18 145Z','url(#skin)','#8c5639',1)
 if bride:s+=path('M-26 126 l10 7 M-24 122 l10 7','none','#b6944c',2.3)
 return group(s,f'translate({x} {y}) scale({scale})')
def poruwa():
 s=''
 # soft distant hills and architectural floor
 s+=path('M15 390 Q90 290 168 338 Q234 255 302 318 Q396 244 475 312 Q595 258 671 332 Q740 281 785 350 L785 500 H15Z','#c5b79a','none',1,'opacity=".45"')
 s+=path('M25 414 Q122 342 209 390 Q298 333 405 373 Q538 319 642 380 Q724 343 775 401 L775 490 H25Z','#aaa68c','none',1,'opacity=".45"')
 # pavilion roof
 s+=path('M82 173 Q168 163 212 123 Q267 125 400 44 Q533 125 588 123 Q632 163 718 173 L705 196 Q400 180 95 196Z','url(#wood)','#684323',2)
 for i in range(25):
  x=105+i*24.5
  s+=path(f'M{x:.1f} 170 Q{(x+400)/2:.1f} 137 {400+(x-400)*.35:.1f} 96','none','#c39b5f',.85,'opacity=".7"')
 s+=path('M92 173 Q400 155 708 173 L711 187 Q400 174 89 187Z','url(#gold)','#76512c',1.5)
 s+=path('M112 190 H688 V216 Q400 206 112 216Z','url(#wood)','#674324',1)
 for x in range(121,685,18):s+=rosette(x,199,5.7)
 # back arch
 s+=path('M212 407 V292 Q228 237 295 221 Q400 176 505 221 Q572 237 588 292 V407','none','url(#gold)',5)
 s+=path('M224 402 V299 Q244 254 305 240 Q400 203 495 240 Q556 254 576 299 V402','none','#b79559',1.5)
 s+=drape(132,210)+drape(668,210,-1)
 s+=column(135,207,466,35)+column(665,207,466,35)
 s+=column(198,218,450,22)+column(602,218,450,22)
 # jasmine garlands
 for a,b in [(150,196),(196,260),(260,330),(330,400),(400,470),(470,540),(540,604),(604,650)]:
  s+=path(f'M{a} 215 Q{(a+b)/2} 249 {b} 215','none','#9a8349',1.7)
  for i in range(1,10):
   t=i/10;xx=a+(b-a)*t;yy=215+68*t*(1-t)
   s+=circle(round(xx,1),round(yy,1),2.6,'#f3e6c2')
 # platform and steps
 s+=path('M118 454 L682 454 736 488 64 488Z','url(#ivory)','#9c7542',1.5)
 s+=path('M64 488 H736 V504 H64Z','url(#wood)','#805832',1)
 s+=path('M78 504 H722 L737 515 H63Z','url(#gold)','#7e592f',1)
 s+=path('M63 515 H737 V528 H63Z','url(#wood)','#805832',1)
 for x in range(83,722,20):s+=rosette(x,496,5.5)
 # figures
 s+=person(364,251,False,.99)
 s+=group(person(0,0,True,1.0),'translate(442 252) scale(-1 1)')
 # foreground flowers
 for side in [1,-1]:
  ss=''
  for i in range(22):
   x=random.uniform(77,157);y=random.uniform(437,476)
   ss+=circle(round(x,1),round(y,1),random.uniform(2,4),random.choice(['#e5d2a0','#b28d46','#e5c785','#858951']))
  s+=group(ss,'translate(800 0) scale(-1 1)' if side==-1 else '')
 s+=path('M36 546 Q400 532 764 546','none','#af9568',1,'opacity=".5"')
 s+=rect(0,0,800,620,'#fff','filter="url(#paper)" opacity=".045" style="mix-blend-mode:multiply"')
 return svg(s)
(out/'poruwa.svg').write_text(poruwa().replace('viewBox="0 0 800 620"','viewBox="50 30 700 530"',1))

def lotus(x,y,scale=1,open=True):
 s=''
 if open:
  for layer in range(3):
   n=[9,7,5][layer];length=[48,37,25][layer]
   for i in range(n):
    angle=-72+144*i/(n-1)
    s+=group(path(f'M0 0 Q{-length*.48} {-length*.45} 0 {-length} Q{length*.5} {-length*.45} 0 0Z','url(#petal)','#a86e72',.8)+path(f'M0 -2 Q-2 {-length*.5} 0 {-length+4}','none','#e9b6b1',.8),f'rotate({angle})')
  s+=path('M-10 -12 Q0 -21 10 -12Z','#d0ad65')
 else:
  s+=path('M0 0 Q-23 -20 0 -55 Q22 -20 0 0Z','url(#petal)','#a56e77',1)
  s+=path('M0 -1 Q-8 -27 0 -53 M0 -1 Q8 -27 0 -53','none','#d69b9e',.8)
 return group(s,f'translate({x} {y}) scale({scale})')
def lily(x,y,r):
 s=path(f'M0 0 L{r*.76:.1f} {-r*.43:.1f} A{r} {r*.46} 0 1 1 {r*.94:.1f} {-r*.15:.1f}Z','url(#pad)','#61774e',1)
 for i in range(12):
  a=2*math.pi*i/12
  xx=math.cos(a)*r*.9;yy=math.sin(a)*r*.39
  s+=path(f'M0 0 Q{xx*.45:.1f} {yy*.3:.1f} {xx:.1f} {yy:.1f}','none','#c2c79a',.65,'opacity=".7"')
 return group(s,f'translate({x} {y})')
def dragonfly(x,y,angle):
 s=''
 for sign in [1,-1]:
  s+=group(path('M0 0 Q-22 -16 -28 -8 Q-22 0 0 3Z','#e5dcc2','#748478',.8,'opacity=".8"')+path('M0 2 Q-20 2 -25 10 Q-15 12 1 5Z','#e5dcc2','#748478',.8,'opacity=".8"'),f'scale({sign} 1)')
 s+=path('M0 -6 Q3 -2 1 16 L-1 19 Q-3 3 0 -6Z','#657d71','#455d51',.8)+circle(0,-6,3,'#6d8275')
 return group(s,f'translate({x} {y}) rotate({angle})')
def pond():
 s=path('M20 280 Q100 215 175 253 Q236 182 312 238 Q400 159 480 225 Q577 162 643 228 Q728 182 780 243 V440 H20Z','#aab095','none',1,'opacity=".5"')
 s+=path('M20 310 Q114 257 200 294 Q287 224 371 277 Q486 230 552 276 Q674 219 780 291 V420 H20Z','#919f83','none',1,'opacity=".55"')
 s+=path('M18 337 Q130 298 230 322 Q390 291 535 317 Q685 280 782 314 L782 580 Q400 616 18 580Z','url(#water)','none')
 for i in range(170):
  x=random.uniform(25,770);y=random.uniform(327,581);w=random.uniform(4,34)
  s+=path(f'M{x:.1f} {y:.1f} q{w/2:.1f} -2 {w:.1f} 0','none',random.choice(['#e0dbc0','#657f6c','#c6cbb0']),random.uniform(.4,1.4),'opacity=".5"')
 pads=[(89,415,47),(161,466,60),(256,402,35),(330,503,54),(438,424,44),(547,487,68),(662,411,47),(720,515,53),(91,555,65),(232,565,50),(429,557,54),(633,576,61)]
 for x,y,r in pads:s+=lily(x,y,r)
 for x,y,h,sc,op in [(126,470,80,1.2,True),(243,404,60,.8,False),(548,488,73,1,False),(667,414,73,1,True),(637,574,82,1.05,True)]:
  s+=path(f'M{x} {y} Q{x-6} {y-h/2} {x+2} {y-h}','none','#62794e',2.2)
  s+=lotus(x+2,y-h,sc,op)
 s+=dragonfly(580,245,-22)+dragonfly(216,309,18)
 # reed silhouettes on the edges
 for side in [1,-1]:
  a=''
  for i in range(24):
   x=random.uniform(15,92);yy=random.uniform(480,556);h=random.uniform(30,105)
   a+=path(f'M{x:.1f} {yy:.1f} Q{x-9:.1f} {yy-h*.6:.1f} {x+random.uniform(-20,20):.1f} {yy-h:.1f}','none','#64764e',random.uniform(1,2.3),'opacity=".8"')
  s+=group(a,'translate(800 0) scale(-1 1)' if side==-1 else '')
 s+=rect(0,0,800,620,'#fff','filter="url(#paper)" opacity=".06" style="mix-blend-mode:multiply"')
 return svg(s)
(out/'lotus-pond.svg').write_text(pond())
def vine(x,y,scale=1):
 s=path('M0 150 C-19 109 22 91 5 54 Q-5 27 12 0','none','#d7a75e',2)
 for i in range(8):
  yy=18+i*17;xx=7+8*math.sin(i*.8)
  for sign in [-1,1]:
   leaf=path('M0 0 Q-14 -5 -15 -19 Q-2 -17 0 0Z','url(#gold)','#7f532c',.7)
   leaf+=path('M0 0 Q-6 -8 -13 -16','none','#88572e',.7)
   s+=group(leaf,f'translate({xx:.1f} {yy}) scale({sign} 1)')
 s+=rosette(10,7,8)
 return group(s,f'translate({x} {y}) scale({scale})')
def doors():
 s=rect(0,0,800,620,'url(#wood)')
 # lintel and carved masonry
 for y in range(0,620,35):
  s+=path(f'M0 {y} H800','none','#412919',1,'opacity=".6"')
 s+=rect(29,18,742,585,'url(#wood)','stroke="#3e2316" stroke-width="3"')
 s+=path('M67 608 V180 Q70 84 160 67 Q276 38 400 27 Q524 38 640 67 Q730 84 733 180 V608Z','url(#gold)','#51311b',3)
 s+=path('M80 608 V182 Q83 96 166 80 Q278 49 400 40 Q522 49 634 80 Q717 96 720 182 V608Z','url(#wood)','#85562d',2)
 for side in [1,-1]:
  a=''
  a+=path('M91 598 V192 Q94 113 169 96 Q266 72 393 54 V598Z','url(#wood)','#352116',2)
  a+=path('M99 590 V195 Q102 120 172 104 Q271 79 386 62 V590Z','none','#d1a35b',2)
  a+=path('M109 580 V202 Q112 132 175 115 Q274 88 378 74 V580Z','none','#9d7137',2)
  # panel inset
  a+=path('M126 549 V225 Q126 168 177 147 Q242 122 362 103 V549Z','#754521','#3f2918',3)
  a+=path('M133 542 V228 Q133 174 181 154 Q246 129 354 113 V542Z','none','#bf914a',1.5)
  a+=path('M143 531 V235 Q143 185 186 164 Q249 138 344 123 V531Z','url(#wood)','#a7793c',1)
  # diamond lattice across inset
  for yy in range(214,521,27):
   for xx in range(155,339,26):
    if yy<236 and xx<190:continue
    a+=path(f'M{xx} {yy-9} l10 9 -10 9 -10 -9Z','none','#b08043',.9,'opacity=".8"')
    a+=circle(xx,yy,1.8,'url(#gold)')
  # central elongated floral medallion
  a+=path('M248 183 C283 220 322 271 321 326 C320 386 286 428 248 474 C210 428 176 386 175 326 C174 271 213 220 248 183Z','url(#wood)','#d1a35c',3)
  a+=path('M248 193 C281 233 313 275 312 326 C311 380 281 424 248 462 C215 424 185 380 184 326 C183 275 215 233 248 193Z','none','#b58a4c',1.5)
  a+=vine(222,246,1.05)+group(vine(222,246,1.05),'translate(496 0) scale(-1 1)')
  a+=rosette(248,318,32)+rosette(248,318,18)
  a+=path('M248 365 Q228 386 248 423 Q268 386 248 365Z','url(#gold)','#79512b',1)
  for yy in range(236,540,21):
   a+=rosette(116,yy,5)+rosette(366,yy,5)
  a+=rect(124,557,240,21,'url(#gold)','stroke="#68431f" stroke-width="1"')
  for xx in range(137,356,18):a+=rosette(xx,567,6)
  a+=circle(370,360,9,'url(#gold)')+circle(370,360,4,'#694521')
  s+=group(a,'translate(800 0) scale(-1 1)' if side==-1 else '')
 for x in range(49,762,22):
  s+=rosette(x,28,7)
 s+=column(43,40,608,28)+column(757,40,608,28)
 s+=rect(0,0,800,620,'#fff','filter="url(#paper)" opacity=".075" style="mix-blend-mode:multiply"')
 return svg(s)
(out/'carved-doors.svg').write_text(doors())

(out/'lotus-bloom.svg').write_text(svg(lotus(383,395,1.45,True)))
# A softly edged wash for the botanical scene.
washdefs='''<radialGradient id="lake"><stop stop-color="#a6b49b" stop-opacity=".8"/><stop offset=".55" stop-color="#9eaf98" stop-opacity=".65"/><stop offset="1" stop-color="#aeb89b" stop-opacity="0"/></radialGradient>
<filter id="bleed" x="-20%" y="-30%" width="140%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".025" numOctaves="3" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="17" xChannelSelector="R" yChannelSelector="G"/></filter>'''
wash=path('M22 453 Q102 400 224 420 Q378 389 524 417 Q671 397 777 452 Q791 489 719 522 Q605 567 448 557 Q300 580 161 545 Q46 528 22 453Z','url(#lake)','none',1,'filter="url(#bleed)"')
for i in range(130):
 x=random.uniform(65,720);y=random.uniform(440,535);w=random.uniform(5,45)
 wash+=path(f'M{x:.1f} {y:.1f} q{w/2:.1f} -2 {w:.1f} 0','none',random.choice(['#81977e','#cbd0b2','#a2af93']),random.uniform(.4,1.3),'opacity=".45"')
(out/'pond-wash.svg').write_text(svg(wash,washdefs))

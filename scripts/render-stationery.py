"""Render original invitation artwork with Blender 4.5.
Usage: blender -b -P scripts/render-stationery.py -- ivory|lotus|royal [draft]
"""
import bpy, math, random, sys
from mathutils import Vector
from pathlib import Path
random.seed(31)
args=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else ['ivory','draft']
theme=args[0]; draft='draft' in args
root=Path(__file__).resolve().parents[1]
out=root/'public'/'stationery';out.mkdir(parents=True,exist_ok=True)
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
scene=bpy.context.scene
scene.render.engine='CYCLES'
scene.cycles.samples=12 if draft else 40
scene.cycles.use_denoising=True
scene.cycles.device='CPU'
scene.render.resolution_x=540 if draft else 1000
scene.render.resolution_y=960 if draft else 1778
scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG'
scene.render.film_transparent=False
scene.view_settings.view_transform='AgX'
scene.view_settings.look='AgX - Medium High Contrast'
scene.world.color=(.22,.19,.15)
scene.render.filepath=str(out/(theme+'.png'))
def material(name,col,metal=0,rough=.5,noise=0,bump=.02,scale=140):
 m=bpy.data.materials.new(name);m.diffuse_color=(*col,1);m.use_nodes=True
 n=m.node_tree.nodes; l=m.node_tree.links;p=n.get('Principled BSDF')
 p.inputs['Base Color'].default_value=(*col,1)
 p.inputs['Metallic'].default_value=metal;p.inputs['Roughness'].default_value=rough
 if noise:
  tex=n.new('ShaderNodeTexNoise');tex.inputs['Scale'].default_value=scale;tex.inputs['Detail'].default_value=3
  coord=n.new('ShaderNodeTexCoord');l.new(coord.outputs['Object'],tex.inputs['Vector'])
  b=n.new('ShaderNodeBump');b.inputs['Strength'].default_value=noise;b.inputs['Distance'].default_value=bump
  l.new(tex.outputs['Fac'],b.inputs['Height']);l.new(b.outputs['Normal'],p.inputs['Normal'])
 return m
def assign(o,m): o.data.materials.append(m);return o
def mesh(name,verts,faces,mat,smooth=False):
 me=bpy.data.meshes.new(name);me.from_pydata(verts,[],faces);me.update()
 o=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(o);assign(o,mat)
 if smooth:
  for p in me.polygons:p.use_smooth=True
 return o
def bevel(o,amount=.025,segments=3):
 m=o.modifiers.new('Soft finished edges','BEVEL');m.width=amount;m.segments=segments
 m=o.modifiers.new('Weighted normals','WEIGHTED_NORMAL')
 return o
def slab(name,pts,z,thick,mat,edge=.015):
 n=len(pts);v=[(x,y,z) for x,y in pts]+[(x,y,z+thick) for x,y in pts]
 f=[tuple(reversed(range(n))),tuple(range(n,n*2))]
 f += [(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
 return bevel(mesh(name,v,f,mat),edge)
def disk(name,x,y,z,r,mat,scallop=0,depth=.04):
 pts=[(x+r*(1+scallop*math.cos(12*a))*math.cos(a),y+r*(1+scallop*math.cos(12*a))*math.sin(a)) for a in [2*math.pi*i/192 for i in range(192)]]
 return slab(name,pts,z,depth,mat,.012)
def ball(name,loc,scale,mat):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=12,location=loc)
 o=bpy.context.object;o.name=name;o.scale=scale;assign(o,mat)
 for p in o.data.polygons:p.use_smooth=True
 return o
# Each family of fine strokes is a single curve object.
strokes={}
def stroke(pts,mat,r=.01,closed=False):
 key=(mat.name,r)
 if key not in strokes:
  cu=bpy.data.curves.new('Engraving '+mat.name,'CURVE');cu.dimensions='3D';cu.resolution_u=12
  cu.bevel_depth=r;cu.bevel_resolution=3
  o=bpy.data.objects.new(cu.name,cu);bpy.context.collection.objects.link(o);assign(o,mat);strokes[key]=cu
 cu=strokes[key];s=cu.splines.new('POLY');s.points.add(len(pts)-1)
 for p,co in zip(s.points,pts):p.co=(*co,1)
 s.use_cyclic_u=closed
def circle(x,y,z,r,mat,th=.01,n=120):
 stroke([(x+r*math.cos(a),y+r*math.sin(a),z) for a in [2*math.pi*i/n for i in range(n)]],mat,th,True)
def plane(name,z,mat):
 return slab(name,[(-100,-100),(100,-100),(100,100),(-100,100)],z,.01,mat,.001)
ivory=material('Ivory cotton paper',(.76,.665,.51),0,.76,.22,.025,230)
paper=material('Warm paper',(.87,.79,.65),0,.79,.2,.02,210)
gold=material('Brushed champagne gold',(.68,.43,.16),.77,.23,.13,.01,105)
palegold=material('Pale gold engraving',(.82,.66,.35),.64,.28,.1,.006,150)
pearl=material('Pearl enamel',(.89,.85,.75),.28,.19,.08,.007,110)
wine=material('Oxblood velvet',(.065,.004,.016),.05,.76,.32,.035,195)
ruby=material('Burgundy lacquer',(.19,.023,.042),.3,.33,.13,.013,130)
silk=material('Champagne silk',(.67,.5,.26),.36,.27,.22,.012,220)
def cloud_tint(mat,low,high,scale):
 n=mat.node_tree.nodes;l=mat.node_tree.links
 p=n.get('Principled BSDF');tex=n.new('ShaderNodeTexNoise');tex.inputs['Scale'].default_value=scale;tex.inputs['Detail'].default_value=4
 c=n.new('ShaderNodeTexCoord');l.new(c.outputs['Object'],tex.inputs['Vector'])
 ramp=n.new('ShaderNodeValToRGB');ramp.color_ramp.elements[0].color=(*low,1);ramp.color_ramp.elements[1].color=(*high,1)
 l.new(tex.outputs['Fac'],ramp.inputs[0]);l.new(ramp.outputs['Color'],p.inputs['Base Color'])
cloud_tint(paper,(.73,.65,.52),(.91,.84,.71),1.8)
cloud_tint(ivory,(.66,.56,.39),(.81,.72,.56),3.5)
cloud_tint(wine,(.045,.002,.009),(.085,.008,.024),2.5)
def heart(x,y,z,r,mat):
 pts=[]
 for i in range(160):
  t=2*math.pi*i/160
  xx=16*math.sin(t)**3/17
  yy=(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))/17
  pts.append((x+r*xx,y+r*yy))
 slab('Sculpted heart',pts,z,.08,mat,.055)
def rosette(x,y,z,r,mat):
 for j in range(10):
  a=2*math.pi*j/10
  pts=[]
  for k in range(33):
   t=2*math.pi*k/32
   u=r*(.52+.47*math.cos(t));v=r*.18*math.sin(t)
   pts.append((x+u*math.cos(a)-v*math.sin(a),y+u*math.sin(a)+v*math.cos(a),z+.01*math.sin(t)**2))
  stroke(pts,mat,.009,True)
def embossed_leaf(x,y,z,angle,length,width,mat):
 a=angle;pts=[]
 for i in range(25):
  t=2*math.pi*i/24;u=length*(1-math.cos(t))/2;v=width*math.sin(t)*math.sin(t/2)
  pts.append((x+u*math.cos(a)-v*math.sin(a),y+u*math.sin(a)+v*math.cos(a),z))
 stroke(pts,mat,.008,True)
 stroke([(x,y,z),(x+length*math.cos(a),y+length*math.sin(a),z)],mat,.006)
def spray(x,y,z,angle,sc,mat):
 ca,sa=math.cos(angle),math.sin(angle)
 def p(u,v):return (x+sc*(u*ca-v*sa),y+sc*(u*sa+v*ca),z)
 stroke([p(i/40*1.2,.11*math.sin(i/40*math.pi)) for i in range(41)],mat,.012)
 for i in range(1,8):
  u=i*.15;v=.11*math.sin(u/1.2*math.pi)
  xx,yy,_=p(u,v)
  for sign in [-1,1]:embossed_leaf(xx,yy,z,angle+sign*(.7+random.random()*.2),sc*(.22+random.random()*.13),sc*.06,mat)
 xx,yy,_=p(1.18,.03);rosette(xx,yy,z,sc*.16,mat)
relief_buffers={}
def relief_leaf(x,y,z,angle,length,width,mat,height=.045):
 key=mat.name
 if key not in relief_buffers:relief_buffers[key]=[[],[],mat]
 verts,faces,_=relief_buffers[key];base=len(verts)
 ca,sa=math.cos(angle),math.sin(angle)
 for j in range(13):
  t=j/12
  for k in range(7):
   v=k/3-1
   u=length*t;w=width*math.sin(math.pi*t)**.72*v
   zz=z+height*math.sin(math.pi*t)*(1-v*v)
   verts.append((x+u*ca-w*sa,y+u*sa+w*ca,zz))
 for j in range(12):
  for k in range(6):
   a=base+j*7+k;faces.append((a,a+1,a+8,a+7))
def relief_flower(x,y,z,r,mat):
 for layer,count in [(0,10),(1,7)]:
  for i in range(count):
   a=2*math.pi*(i+layer*.4)/count
   relief_leaf(x,y,z+layer*.018,a,r*(1-layer*.45),r*(.19-layer*.035),mat,r*.16)
def relief_spray(x,y,z,angle,length,mat):
 ca,sa=math.cos(angle),math.sin(angle)
 def pos(t):return (x+length*t*ca,y+length*t*sa)
 stroke([(pos(t)[0],pos(t)[1],z) for t in [i/40 for i in range(41)]],mat,.012)
 for i in range(1,10):
  t=i/11;xx,yy=pos(t)
  for sign in [-1,1]:
   relief_leaf(xx,yy,z,angle+sign*.85,length*(.18-.07*t),length*.028,mat,.035)
 xx,yy=pos(1);relief_flower(xx,yy,z,.17*length,mat)
def seal(x,y,z,r):
 disk('Scalloped seal base',x,y,z,r,gold,.055,.07)
 disk('Pearl seal face',x,y,z+.07,r*.91,pearl,.05,.06)
 circle(x,y,z+.145,r*.79,palegold,.012)
 circle(x,y,z+.15,r*.72,gold,.008)
 for i in range(32):
  a=2*math.pi*i/32
  ball('Pearl bead',(x+r*.85*math.cos(a),y+r*.85*math.sin(a),z+.15),(r*.035,)*3,pearl)
 for i in range(12):
  a=2*math.pi*i/12
  relief_flower(x+r*.62*math.cos(a),y+r*.62*math.sin(a),z+.15,r*.11,palegold)
 heart(x,y,z+.16,r*.40,pearl)
# camera and studio lighting
def area(loc,power,size,color,target=(0,0,0),shape='DISK'):
 bpy.ops.object.light_add(type='AREA',location=loc);o=bpy.context.object;o.data.energy=power;o.data.shape=shape;o.data.size=size;o.data.color=color
 o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()
area((-4,5,9),1100,6,(1,.87,.7))
area((4,1,7),700,5,(.79,.88,1))
area((0,-5,8),400,4,(1,.93,.8))
bpy.ops.object.camera_add(location=(0,0,15))
cam=bpy.context.object;cam.rotation_euler=(0,0,0);cam.data.type='ORTHO';cam.data.ortho_scale=9
scene.camera=cam
if theme=='ivory':
 plane('Cotton stationery background',-.05,paper)
 # A folded envelope that extends beyond the edges of the portrait.
 slab('Envelope body',[(-5,-6),(5,-6),(5,6),(-5,6)],0,.07,ivory)
 slab('Lower folded paper',[(-5,-5),(5,-5),(0,.1)],.072,.035,paper)
 slab('Left fold',[(-5,-5),(-5,2.0),(.03,-.05)],.075,.035,ivory)
 slab('Right fold',[(5,-5),(-.03,-.05),(5,2.0)],.075,.035,ivory)
 slab('Envelope flap',[(-5,6),(5,6),(5,1.72),(0,-.45),(-5,1.72)],.12,.04,paper)
 stroke([(-5,1.72,.165),(0,-.45,.165),(5,1.72,.165)],palegold,.009)
 # Tone on tone botanical embossing on the flap and lower paper.
 for side in [-1,1]:
  relief_spray(side*2.7,1.4,.18,(-.25 if side==-1 else math.pi+.25),1.15,ivory)
  relief_spray(side*2.6,-1.75,.115,(.3 if side==-1 else math.pi-.3),.90,ivory)
 seal(0,-.42,.19,.95)
elif theme=='royal':
 plane('Burgundy velvet',-.06,wine)
 # A double engraved frame with corner bouquets.
 for x in [-2.32,2.32]:
  stroke([(x,-4.25,0),(x,4.25,0)],gold,.012)
  stroke([(x*.975,-4.15,0),(x*.975,4.15,0)],palegold,.006)
 for y in [-4.23,4.23]:
  stroke([(-2.32,y,0),(2.32,y,0)],gold,.012)
  stroke([(-2.25,y*.975,0),(2.25,y*.975,0)],palegold,.006)
 for side in [-1,1]:
  for end in [-1,1]:
   ang=math.atan2(-end,-side)
   spray(side*2.2,end*4.0,.015,ang,1.0,gold)
   relief_flower(side*2.08,end*3.91,.025,.23,palegold)
   relief_spray(side*2.17,end*3.95,.02,math.atan2(-end,-side),1.25,gold)
 # Rolled royal invitation, with a clean area for live typography.
 slab('Parchment',[(-2.05,-1.95),(2.05,-1.95),(2.05,1.65),(-2.05,1.65)],.10,.055,ivory)
 for inset in [.13,.19]:
  x=2.05-inset;lo=-1.95+inset;hi=1.65-inset
  stroke([(-x,lo,.165),(x,lo,.165),(x,hi,.165),(-x,hi,.165)],gold,.008,True)
 for side in [-1,1]:
  relief_spray(side*1.84,1.42,.17,-math.pi/2,.50,gold)
  relief_flower(side*1.67,-1.58,.18,.16,palegold)
 for y in [-1.95,1.65]:
  ball('Rolled parchment',(0,y,.26),(2.20,.16,.18),silk)
  for x in [-2.17,-1.93,1.93,2.17]:
   ball('Gilt roll fitting',(x,y,.27),(.09,.19,.21),gold)
  for i in range(19):
   x=-1.8+i*.2
   stroke([(x,y-.11,.37),(x,y+.11,.37)],palegold,.006)
 rosette(0,1.24,.17,.20,gold)
elif theme=='lotus':
 # Blend the still water into the cotton paper using world-space coordinates.
 water=material('Water and paper',(.87,.79,.65),0,.79,.2,.02,210)
 nt=water.node_tree;n=nt.nodes;l=nt.links
 paperbs=n.get('Principled BSDF')
 wb=n.new('ShaderNodeBsdfPrincipled')
 wb.inputs['Base Color'].default_value=(.16,.25,.19,1)
 wb.inputs['Roughness'].default_value=.23
 wb.inputs['Coat Weight'].default_value=.45
 noise=n.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=7;noise.inputs['Detail'].default_value=3
 bu=n.new('ShaderNodeBump');bu.inputs['Strength'].default_value=.18;bu.inputs['Distance'].default_value=.04
 l.new(noise.outputs['Fac'],bu.inputs['Height']);l.new(bu.outputs['Normal'],wb.inputs['Normal'])
 geo=n.new('ShaderNodeNewGeometry');sep=n.new('ShaderNodeSeparateXYZ');l.new(geo.outputs['Position'],sep.inputs[0])
 ramp=n.new('ShaderNodeMapRange');ramp.clamp=True;ramp.interpolation_type='SMOOTHERSTEP'
 ramp.inputs['From Min'].default_value=-.45;ramp.inputs['From Max'].default_value=-1.8
 l.new(sep.outputs['Y'],ramp.inputs['Value'])
 mix=n.new('ShaderNodeMixShader');l.new(ramp.outputs['Result'],mix.inputs[0]);l.new(paperbs.outputs[0],mix.inputs[1]);l.new(wb.outputs[0],mix.inputs[2])
 l.new(mix.outputs[0],n.get('Material Output').inputs['Surface'])
 plane('Water surface',-.12,water)
 leaf=material('Lotus leaves',(.19,.29,.12),.07,.4,.24,.016,90)
 vein=material('Leaf veins',(.32,.39,.19),.04,.5)
 petal=material('Lotus petals',(.87,.54,.49),0,.38,.14,.012,90)
 pp=petal.node_tree.nodes.get('Principled BSDF');pp.inputs['Subsurface Weight'].default_value=.18
 pp.inputs['Subsurface Radius'].default_value=(.6,.25,.16)
 # Vertex colors preserve subtle petal pigment along the length.
 n=petal.node_tree.nodes.new('ShaderNodeVertexColor');n.layer_name='Tint'
 petal.node_tree.links.new(n.outputs['Color'],pp.inputs['Base Color'])
 def pad(x,y,r,z):
  verts=[(x,y,z+.012)];faces=[];N=72
  for j in range(1,6):
   rr=r*j/5
   for i in range(N):
    a=.13+(2*math.pi-.26)*i/(N-1)
    verts.append((x+rr*math.cos(a),y+rr*math.sin(a)*.63,z+.09*(j/5)**3+.012*math.sin(a*12)*j/5))
  for i in range(N-1):faces.append((0,1+i,2+i))
  for j in range(4):
   for i in range(N-1):
    a=1+j*N+i;faces.append((a,a+1,a+N+1,a+N))
  mesh('Curved lily pad',verts,faces,leaf,True)
  for i in range(18):
   a=.16+(2*math.pi-.32)*i/17
   stroke([(x+r*t*math.cos(a),y+r*t*math.sin(a)*.63,z+.014+.09*t**3) for t in [j/12 for j in range(13)]],vein,.006)
 for x,y,r in [(-1.8,-2.1,.62),(1.75,-2.2,.74),(-1.55,-3.35,.8),(.8,-3.65,.73),(-.45,-3.7,.62),(1.8,-3.2,.52),(-.9,-2,.48)]:
  pad(x,y,r,-.03)
  for rr in [.85,1.08]:
   stroke([(x+r*rr*math.cos(a),y+r*rr*.63*math.sin(a),-.053) for a in [2*math.pi*i/100 for i in range(100)]],vein,.004,True)
 def flower(x,y,z,size):
  for layer,(count,length,up) in enumerate([(15,1,.42),(13,.82,.72),(11,.63,1.0),(8,.42,1.15)]):
   for i in range(count):
    a=2*math.pi*(i+.4*layer)/count
    verts=[];faces=[];colors=[]
    for j in range(17):
     t=j/16
     for k in range(9):
      v=k/4-1
      u=size*length*t*(1+.045*math.sin(i*4.1+layer))
      w=size*.19*length*math.sin(math.pi*t)**.85*v
      zz=z+size*(up*t**1.8+.075*(1-v*v)*math.sin(math.pi*t))
      px=u*math.cos(a)-w*math.sin(a)
      py=(u*math.sin(a)+w*math.cos(a))*.85
      pz=zz-z
      tilt=-.48
      verts.append((x+px,y+py*math.cos(tilt)-pz*math.sin(tilt),z+py*math.sin(tilt)+pz*math.cos(tilt)))
      c0=(.97,.82,.66);c1=(.55,.105,.21)
      tcol=t**1.8*.85
      colors.append(tuple(c0[q]*(1-tcol)+c1[q]*tcol for q in range(3))+(1,))
    for j in range(16):
     for k in range(8):
      v=j*9+k;faces.append((v,v+1,v+10,v+9))
    ob=mesh('Sculpted lotus petal',verts,faces,petal,True)
    attr=ob.data.color_attributes.new(name='Tint',type='FLOAT_COLOR',domain='POINT')
    for c,val in zip(attr.data,colors):c.color=val
    sol=ob.modifiers.new('Petal thickness','SOLIDIFY');sol.thickness=.008
  for i in range(28):
   a=i*2.39996;r=.13*size*math.sqrt(i/28)
   ball('Golden stamen',(x+r*math.cos(a),y+r*.72*math.sin(a),z+size*.62),(size*.022,size*.022,size*.07),gold)
 flower(.15,-2.4,.22,1.42)
 flower(-1.7,-2.5,.18,.65)
else:raise ValueError(theme)
for verts,faces,mat in relief_buffers.values():
 mesh('Raised botanical carving',verts,faces,mat,True)
bpy.ops.wm.save_as_mainfile(filepath='/tmp/wedding-'+theme+'.blend')
bpy.ops.render.render(write_still=True)

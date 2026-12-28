# Draws the volume covers in assets/covers. Run from the site folder:  python3 tools/covers.py
# To add one: add a branch to cover() with what is inside the block, add it to COV with a color, and run this.
# x runs down to the right, y down to the left, z up. Draw things at the back first.
import math
W='#f2f4f7';G1='#c3cad3';G2='#8b95a1';S='#8fd3ff';A='#ffd66b';P='#ff5c8a';M='#7fe0b0';V='#b7a2ff';K='#000000'
def shade(c,k):
    r=[int(c[i:i+2],16) for i in(1,3,5)]; return '#'+''.join(f'{int(v*k):02x}' for v in r)
C30=math.cos(math.radians(30))
class Scene:
    def __init__(s,u=30): s.u=u; s.o=[]; s.b=[1e9,1e9,-1e9,-1e9]
    def pt(s,x,y,z):
        X=(x-y)*C30*s.u; Y=(x+y)*.5*s.u-z*s.u
        s.b=[min(s.b[0],X),min(s.b[1],Y),max(s.b[2],X),max(s.b[3],Y)]; return X,Y
    def poly(s,ps,f,**k):
        d='M'+' '.join('%.1f %.1f'%s.pt(*p) for p in ps)+'Z'; s.o.append(f'<path d="{d}" fill="{f}" stroke="{f}" stroke-width="0.6"/>')
    def line(s,ps,c=K,w=3,dash=''):
        d='M'+' '.join('%.1f %.1f'%s.pt(*p) for p in ps); s.o.append(f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"{f" stroke-dasharray={chr(34)}{dash}{chr(34)}" if dash else ""}/>')
    def box(s,x,y,z,a,b,h,c=W,t=None):
        l,r=(G1,G2) if c==W else (shade(c,.80),shade(c,.58))
        s.poly([(x,y,z+h),(x+a,y,z+h),(x+a,y+b,z+h),(x,y+b,z+h)],t or c)
        s.poly([(x,y+b,z+h),(x+a,y+b,z+h),(x+a,y+b,z),(x,y+b,z)],l)
        s.poly([(x+a,y,z+h),(x+a,y+b,z+h),(x+a,y+b,z),(x+a,y,z)],r)
    def cyl(s,x,y,z,r,h,c=W,rings=0):
        rx=r*C30*s.u*1.414*1.0; ry=rx*.5774; X,Y=s.pt(x,y,z); Y2=Y-h*s.u
        s.o.append(f'<path d="M{X-rx:.1f} {Y2:.1f}V{Y:.1f}A{rx:.1f} {ry:.1f} 0 0 0 {X+rx:.1f} {Y:.1f}V{Y2:.1f}Z" fill="{G1}"/><path d="M{X:.1f} {Y2:.1f}V{Y+ry:.1f}A{rx:.1f} {ry:.1f} 0 0 0 {X+rx:.1f} {Y:.1f}V{Y2:.1f}Z" fill="{G2}"/>')
        for i in range(1,rings+1):
            q=Y-h*s.u*i/(rings+1); s.o.append(f'<path d="M{X-rx:.1f} {q:.1f}A{rx:.1f} {ry:.1f} 0 0 0 {X+rx:.1f} {q:.1f}" fill="none" stroke="#000" stroke-width="2.5"/>')
        s.o.append(f'<ellipse cx="{X:.1f}" cy="{Y2:.1f}" rx="{rx:.1f}" ry="{ry:.1f}" fill="{c}"/>')
    def block(s,a,b,h,cx,cy,fl,wl,wr,ff):
        # solid a x b x h, front corner removed beyond cx,cy above floor fl
        s.poly([(0,0,h),(a,0,h),(a,cy,h),(cx,cy,h),(cx,b,h),(0,b,h)],W)
        s.poly([(0,b,h),(cx,b,h),(cx,b,fl),(a,b,fl),(a,b,0),(0,b,0)],G1)
        s.poly([(a,0,h),(a,cy,h),(a,cy,fl),(a,b,fl),(a,b,0),(a,0,0)],G2)
        s.poly([(cx,cy,fl),(a,cy,fl),(a,b,fl),(cx,b,fl)],ff)
        s.poly([(cx,cy,h),(a,cy,h),(a,cy,fl),(cx,cy,fl)],wr)
        s.poly([(cx,cy,h),(cx,b,h),(cx,b,fl),(cx,cy,fl)],wl)
    def face_y(s,x,y,z,pts,c,**k): s.poly([(x+u,y,z+v) for u,v in pts],c)
    def svg(s,label=None,pad=4,style='width: 100%; height: auto; display: block'):
        x0,y0,x1,y1=s.b; a=f'role="img" aria-label="{label}"' if label else 'aria-hidden="true"'
        return f'<svg viewBox="{x0-pad:.0f} {y0-pad:.0f} {x1-x0+2*pad:.0f} {y1-y0+2*pad:.0f}" {a} style="{style}">'+''.join(s.o)+'</svg>'

def cover(kind,c):
    s=Scene(24); s.block(8,8,6.6,1.5,1.5,.9,shade(c,.86),shade(c,.70),c); z=.9
    if kind=='web':
        s.line([(3.2,3.3,z),(6.2,3.3,z),(6.2,6.4,z)],K,3); s.box(2.6,2.6,z,1.5,1.5,2.6,W); s.box(5.5,5.7,z,1.5,1.5,1.2,W); s.o.append('')
        X,Y=s.pt(6.2,4.4,z); s.o.append(f'<circle cx="{X:.1f}" cy="{Y:.1f}" r="7" fill="{P}"/>')
    if kind=='workers':
        for i,(h,f) in enumerate(((3.4,2.2),(3.4,.9),(3.4,3.4))):
            x,y=(2.4+i*1.85),3.6
            s.box(x,y,z,1.3,1.3,h,W if i<2 else K); s.poly([(x+.2,y+1.3,z+.2),(x+1.1,y+1.3,z+.2),(x+1.1,y+1.3,z+.2+(h-.4)*f/3.4),(x+.2,y+1.3,z+.2+(h-.4)*f/3.4)],K if i<2 else P)
    if kind=='latency':
        for i,h in enumerate((1.0,3.4,4.4,2.9,1.7,1.0,.6)): s.box(2.2+i*.8,4.2,z,.62,1.5,h,W if i<6 else P)
    if kind=='architecture':
        s.box(2.4,2.4,z,1.5,1.5,3.4,W); s.box(5.6,2.4,z,1.5,1.5,2.0,W); s.box(3.9,2.75,z+1.2,1.7,.8,.5,A); s.box(2.4,5.6,z,1.5,1.5,1.4,W); s.box(5.6,5.6,z,1.5,1.5,.8,W)
    if kind=='security':
        s.box(3.1,3.1,z,3.4,3.4,2.9,W); y=6.5
        X,Y=s.pt(4.8,y,z+1.75); s.o.append(f'<ellipse cx="{X:.1f}" cy="{Y:.1f}" rx="7.5" ry="9" fill="#000"/>'); s.poly([(4.62,y,z+1.6),(4.98,y,z+1.6),(5.12,y,z+.7),(4.48,y,z+.7)],K)
    if kind=='signin':
        # a key lying on the floor: a bow with a hole, a shaft and two teeth
        s.box(2.1,2.7,z,2.8,2.8,.75,W); s.poly([(2.95,3.55,z+.75),(4.05,3.55,z+.75),(4.05,4.65,z+.75),(2.95,4.65,z+.75)],K)
        s.box(4.9,3.75,z,2.7,.7,.75,W); s.box(5.8,4.45,z,.5,.65,.75,W); s.box(6.9,4.45,z,.5,.65,.75,P)
    return s
COV=[('web',S),('workers',P),('latency',A),('architecture',M),('security',V),('signin',A)]
if __name__ == '__main__':
    import re
    for k, c in COV:
        svg = re.sub(r'<svg (.*?) style="[^"]*">', r'<svg xmlns="http://www.w3.org/2000/svg" \1>', cover(k, c).svg(), count=1)
        open(f'assets/covers/{k}.svg', 'w').write(svg); print('drew', k)

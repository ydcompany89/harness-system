from PIL import Image, ImageDraw, ImageFont, ImageFilter
import sys
FD='pk/package/dist/public/static/'
C='/home/user/harness-system/launch/rs/sales/insole-deck-v2/cards/'
A='/home/user/harness-system/launch/rs/design/fair-print/assets/'
W,Hh=1080,1350
def F(w,s): return ImageFont.truetype(FD+f'Pretendard-{w}.otf',s)
def logo(name,h):
    l=Image.open(A+name).convert('RGBA'); r=h/l.height; return l.resize((int(l.width*r),h),Image.LANCZOS)
def headline(d,x,y,lines,size,color,hl=None,hlcol=None,gap=1.18):
    f=F('ExtraBold',size)
    for i,ln in enumerate(lines):
        yy=y+int(i*size*gap)
        if hl and hl in ln:
            pre,post=ln.split(hl,1); xx=x
            d.text((xx,yy),pre,font=f,fill=color); xx+=d.textlength(pre,font=f)
            tw=d.textlength(hl,font=f)
            d.rectangle([xx-6,yy+size*0.18,xx+tw+6,yy+size*1.08],fill=hlcol[0])
            d.text((xx,yy),hl,font=f,fill=hlcol[1]); xx+=tw
            d.text((xx,yy),post,font=f,fill=color)
        else: d.text((x,yy),ln,font=f,fill=color)
def pill(d,cx,y,txt,bg,fg,size=34):
    f=F('Bold',size); tw=d.textlength(txt,font=f); pw=tw+64
    d.rounded_rectangle([cx-pw/2,y,cx+pw/2,y+size+34],radius=(size+34)//2,fill=bg); d.text((cx-tw/2,y+15),txt,font=f,fill=fg)

# V1: 다크 상단 + 소파 사진
im=Image.new('RGB',(W,Hh),'#1C2A20'); p=Image.open(C+'hold.jpg').convert('RGB')
p=p.resize((W,int(p.height*W/p.width)),Image.LANCZOS); im.paste(p,(0,Hh-p.height))
g=Image.new('L',(W,140)); [g.putpixel((x,y),int(255*(1-y/140))) for y in range(140) for x in range(W)]
im.paste(Image.new('RGB',(W,140),'#1C2A20'),(0,Hh-p.height),g)
d=ImageDraw.Draw(im)
im.paste(l:=logo('rs-logo-lime.png',62),(W-l.width-60,58),l)
d.text((72,150),'쓰던 깔창, 버리지 마세요',font=F('Medium',38),fill='#A9B8AC')
headline(d,68,215,['운동화는 그대로,','안쪽만 바꿨더니'],96,'#FFFFFF',hl='안쪽만',hlcol=('#C6F432','#1C2A20'))
pill(d,W-200,Hh-120,'넘겨서 보기  →','#C6F432','#1C2A20',30)
im.save('C1_hook_dark.jpg',quality=93)

# V2: 밝은 풀블리드 (링컵 사진)
p=Image.open(C+'ring.jpg').convert('RGB'); s=max(W/p.width,Hh/p.height)
p=p.resize((int(p.width*s),int(p.height*s)),Image.LANCZOS); x0=(p.width-W)//2; im=p.crop((x0,p.height-Hh,x0+W,p.height))
ov=Image.new('RGBA',(W,Hh),(0,0,0,0)); od=ImageDraw.Draw(ov)
for y in range(560): od.line([(0,y),(W,y)],fill=(246,245,240,int(235*(1-y/560)**0.8)))
im=Image.alpha_composite(im.convert('RGBA'),ov); d=ImageDraw.Draw(im)
im.paste(l:=logo('rs-logo-ink.png',62),(W-l.width-60,58),l)
d.text((72,150),'쓰던 깔창, 버리지 마세요',font=F('Medium',38),fill='#5F6B64')
headline(d,68,215,['운동화는 그대로,','안쪽만 바꿨더니'],96,'#1A1D1A',hl='안쪽만',hlcol=('#C6F432','#1A1D1A'))
pill(d,W-200,Hh-120,'넘겨서 보기  →','#1C2A20','#C6F432',30)
im.convert('RGB').save('C2_hook_light.jpg',quality=93)

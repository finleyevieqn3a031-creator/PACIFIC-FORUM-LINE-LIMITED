document.addEventListener('DOMContentLoaded',()=>{
    document.getElementById('yr').textContent=new Date().getFullYear();
    const nb=document.getElementById('navbar');
    window.addEventListener('scroll',()=>{nb.classList.toggle('scrolled',window.scrollY>40)},{passive:true});
    const mb=document.getElementById('menu-btn'),mo=document.getElementById('mobile-overlay');
    if(mb&&mo){mb.addEventListener('click',()=>{mb.classList.toggle('active');mo.classList.toggle('active');document.body.style.overflow=mo.classList.contains('active')?'hidden':''});mo.querySelectorAll('a').forEach(l=>l.addEventListener('click',()=>{mb.classList.remove('active');mo.classList.remove('active');document.body.style.overflow=''}))}
    const io=new IntersectionObserver(e=>{e.forEach(el=>{if(el.isIntersecting)el.target.classList.add('visible')})},{threshold:.12,rootMargin:'0px 0px -60px 0px'});
    document.querySelectorAll('.anim-scroll').forEach(el=>io.observe(el));
    document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',function(e){e.preventDefault();const id=this.getAttribute('href');if(id==='#')return;const t=document.querySelector(id);if(t)window.scrollTo({top:t.getBoundingClientRect().top+window.pageYOffset-nb.offsetHeight-10,behavior:'smooth'})})});
    const f=document.getElementById('pf-form');
    if(f){f.addEventListener('submit',e=>{e.preventDefault();const b=f.querySelector('.submit-btn'),o=b.textContent;b.textContent='Bouncing... 🐻';b.disabled=true;b.style.opacity='.7';setTimeout(()=>{b.textContent='✓ Bear Hug Sent! 🤗';b.style.background='var(--pink)';b.style.color='#fff';b.style.borderColor='var(--pink)';setTimeout(()=>{f.reset();b.textContent=o;b.disabled=false;b.style.opacity='';b.style.background='';b.style.color='';b.style.borderColor=''},3000)},1500)})}
    // Honey drops + paw prints + bouncing circles
    const cv=document.getElementById('bear-bg');if(cv){const ctx=cv.getContext('2d');let w,h;function rs(){w=cv.width=innerWidth;h=cv.height=innerHeight}rs();addEventListener('resize',rs);
    // Honey drops
    const drops=[];for(let i=0;i<10;i++){drops.push({x:Math.random()*w,y:Math.random()*h,r:Math.random()*2.5+1,vy:Math.random()*.08+.02,o:Math.random()*.03+.01,phase:Math.random()*Math.PI*2})}
    // Paw prints (4 circles: 1 pad + 3 toes)
    const paws=[];for(let i=0;i<6;i++){paws.push({x:Math.random()*w,y:Math.random()*h,size:Math.random()*4+2,rot:Math.random()*360,o:Math.random()*.015+.004,vy:-(Math.random()*.03+.01),phase:Math.random()*Math.PI*2})}
    // Bouncing circles
    const balls=[];for(let i=0;i<8;i++){balls.push({x:Math.random()*w,y:Math.random()*h,r:Math.random()*3+1.5,vy:Math.random()*.2+.1,dir:1,ground:h*.4+Math.random()*(h*.5),o:Math.random()*.025+.008,phase:Math.random()*Math.PI*2,
    color:['245,158,11','249,168,212','254,243,199','192,120,88'][Math.floor(Math.random()*4)]})}
    let t=0;
    function dr(){ctx.clearRect(0,0,w,h);t+=.007;
    // Drops
    drops.forEach(d=>{d.y+=d.vy;if(d.y>h+10){d.y=-10;d.x=Math.random()*w}
    const fl=.5+.5*Math.sin(t*2+d.phase);
    // Teardrop shape
    ctx.save();ctx.translate(d.x,d.y);
    ctx.beginPath();ctx.moveTo(0,-d.r*1.5);ctx.quadraticCurveTo(d.r,d.r*.5,0,d.r);ctx.quadraticCurveTo(-d.r,d.r*.5,0,-d.r*1.5);
    ctx.fillStyle=`rgba(245,158,11,${d.o*fl})`;ctx.fill();ctx.restore()});
    // Paws
    paws.forEach(p=>{p.y+=p.vy;if(p.y<-20){p.y=h+20;p.x=Math.random()*w}
    const fl=.5+.5*Math.sin(t*1.5+p.phase);const a=p.o*fl;const s=p.size;
    ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot*Math.PI/180);
    // Pad
    ctx.beginPath();ctx.ellipse(0,0,s,s*.8,0,0,Math.PI*2);ctx.fillStyle=`rgba(192,120,88,${a})`;ctx.fill();
    // Toes
    const ts=s*.4;
    ctx.beginPath();ctx.arc(-s*.5,-s*.8,ts,0,Math.PI*2);ctx.fill();
    ctx.beginPath();ctx.arc(0,-s*1.1,ts,0,Math.PI*2);ctx.fill();
    ctx.beginPath();ctx.arc(s*.5,-s*.8,ts,0,Math.PI*2);ctx.fill();
    ctx.restore()});
    // Balls
    balls.forEach(b=>{b.y+=b.vy*b.dir;if(b.y>b.ground){b.dir=-1}if(b.y<b.ground-50)b.dir=1;
    const sq=b.dir>0?1:.85;
    ctx.beginPath();ctx.ellipse(b.x,b.y,b.r*(.5+.5/sq),b.r*sq,0,0,Math.PI*2);ctx.fillStyle=`rgba(${b.color},${b.o})`;ctx.fill()});
    requestAnimationFrame(dr)}dr()}
});

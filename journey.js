(() => {
  const root = document.documentElement;
  const sections = [...document.querySelectorAll(".scene")];
  const nav = document.querySelector(".rail");
  const time = document.querySelector(".dial time");
  const toggle = document.querySelector(".motion");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  canvas.setAttribute("aria-hidden", "true");
  let current = -1, motion = !reduce.matches, elapsed = 0, request = 0, last = 0;

  const steps = sections.map(section => {
    const link = document.createElement("a");
    const label = document.createElement("span");
    link.href = "#" + section.id;
    label.textContent = section.querySelector("h2").textContent;
    link.append(label);
    nav.append(link);
    return link;
  });

  const clocks = ["06:20","09:45","14:10","17:42","19:30","22:18","00:00"];
  function setScene(index) {
    if (index === current) return;
    if (current >= 0) {
      sections[current].classList.remove("here");
      steps[current].removeAttribute("aria-current");
    }
    current = index;
    const section = sections[index];
    section.classList.add("here");
    steps[index].setAttribute("aria-current", "step");
    time.textContent = clocks[index];
    const [h, m] = clocks[index].split(":").map(Number);
    document.querySelector(".hour").style.transform = "rotate(" + (h * 30 + m / 2) + "deg)";
    document.querySelector(".minute").style.transform = "rotate(" + m * 6 + "deg)";
    elapsed = 0;
    section.querySelector(".art").append(canvas);
    resize();
  }

  // Snap to real sections. Let larger text flow through a tall chapter first.
  let pending = false;
  function sync() {
    pending = false;
    const middle = scrollY + innerHeight / 2;
    const index = sections.findLastIndex(s => s.offsetTop <= middle);
    setScene(Math.max(0,index));
  }
  window.addEventListener("scroll", () => {
    if (!pending) requestAnimationFrame(sync);
    pending = true;
  }, { passive: true });
  function canTurn(dir) {
    const rect = sections[current].getBoundingClientRect();
    return Boolean(sections[current + dir]) &&
      (dir > 0 ? rect.bottom <= innerHeight + 2 : rect.top >= -2);
  }

  // A short mouse wheel notch would otherwise snap back to the same page.
  // Ignore momentum from the same trackpad gesture, without trapping zoom.
  let wheel = 0, lastWheel = 0, lockedUntil = 0;
  window.addEventListener("wheel", e => {
    if (e.ctrlKey || e.shiftKey || e.altKey || e.metaKey ||
        Math.abs(e.deltaY) <= Math.abs(e.deltaX) || e.defaultPrevented) return;
    const dir = Math.sign(e.deltaY);
    const now = performance.now();
    const gap = now - lastWheel;
    lastWheel = now;
    if (now < lockedUntil) {
      e.preventDefault();
      if (gap < 120) lockedUntil = Math.max(lockedUntil, now + 130);
      return;
    }
    if (!canTurn(dir)) return;
    e.preventDefault();
    if (gap > 140 || Math.sign(wheel) !== dir) wheel = 0;
    wheel += e.deltaY * [1, 32, innerHeight][e.deltaMode];
    if (Math.abs(wheel) < 22) return;
    wheel = 0;
    lockedUntil = now + (motion ? 560 : 130);
    sections[current + dir].scrollIntoView();
  }, { passive: false });

  // Native snapping can undo a slow, deliberate swipe shorter than half a screen.
  // Keep the drag native and only guide the landing on single-screen chapters.
  let swipe, landing, settleTimer;
  function cancelLanding() {
    clearTimeout(settleTimer);
    landing = null;
  }
  function finishLanding() {
    const dest = landing;
    cancelLanding();
    if (dest && Math.abs(dest.getBoundingClientRect().top) > 1) {
      dest.scrollIntoView({ behavior: "instant" });
    }
  }
  function waitForIdle() {
    if (!landing) return;
    clearTimeout(settleTimer);
    settleTimer = setTimeout(finishLanding, 120);
  }
  window.addEventListener("scrollend", finishLanding);
  window.addEventListener("scroll", waitForIdle, { passive: true });
  for (const type of ["pointerdown", "keydown", "wheel", "resize"]) {
    window.addEventListener(type, cancelLanding, { passive: true });
  }
  window.addEventListener("touchstart", e => {
    swipe = null;
    if (e.touches.length !== 1 || window.visualViewport?.scale > 1.01) return;
    const rect = sections[current].getBoundingClientRect();
    if (Math.abs(rect.top) > 2 || rect.height > innerHeight + 2) return;
    swipe = { index: current, x: e.touches[0].clientX, y: e.touches[0].clientY };
  }, { passive: true });
  window.addEventListener("touchcancel", () => { swipe = null; });
  window.addEventListener("touchend", e => {
    const start = swipe;
    swipe = null;
    if (!start || e.touches.length || !window.getSelection()?.isCollapsed) return;
    const finger = e.changedTouches[0];
    const dy = start.y - finger.clientY;
    if (Math.abs(dy) < Math.min(innerHeight * .16, 98) ||
        Math.abs(dy) < Math.abs(start.x - finger.clientX) * 1.3) return;
    const dest = sections[start.index + Math.sign(dy)];
    if (!dest || dest.offsetHeight > innerHeight + 2) return;
    if (motion && !reduce.matches) {
      requestAnimationFrame(() => dest.scrollIntoView());
    } else {
      // An instant jump during native momentum can skip a second chapter.
      landing = dest;
      waitForIdle();
    }
  }, { passive: true });

  window.addEventListener("keydown", e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.defaultPrevented) return;
    const dir = {ArrowDown:1, PageDown:1, ArrowUp:-1, PageUp:-1}[e.key];
    if (!dir || !canTurn(dir)) return;
    const target = sections[current + dir];
    e.preventDefault();
    target.scrollIntoView();
    if (sections[current].contains(document.activeElement)) {
      target.querySelector(".places a").focus({preventScroll:true});
    }
  });

  // Register the drawing to the original picture, including its portrait crop.
  function resize() {
    const art = canvas.parentElement;
    const {width:w,height:h} = art.getBoundingClientRect();
    if (!w || !h || !ctx) return;
    const dpi = Math.min(devicePixelRatio, 1.6, 1850 / w);
    canvas.width = Math.round(w * dpi);
    canvas.height = Math.round(h * dpi);
    const scale = Math.max(w / 640,h / 360);
    const [x,y] = getComputedStyle(art.querySelector("img")).objectPosition.split(" ").map(p => parseFloat(p)/100);
    ctx.setTransform(scale*dpi,0,0,scale*dpi,(w-640*scale)*x*dpi,(h-360*scale)*y*dpi);
    draw(elapsed);
  }
  function frame(now) {
    if (now - last >= 1000 / 36) {
      elapsed += Math.min(65,now-last) / 1000;
      last = now;
      draw(elapsed);
    }
    request = requestAnimationFrame(frame);
  }
  function play() {
    cancelAnimationFrame(request);
    if (motion && !document.hidden && ctx) {
      last = performance.now();
      request = requestAnimationFrame(frame);
    }
  }
  function preference(on) {
    motion = on;
    root.classList.toggle("still", !on);
    toggle.title = on ? "暂停动画" : "播放动画";
    toggle.setAttribute("aria-label",toggle.title);
    play();
  }
  toggle.addEventListener("click", () => preference(!motion));
  reduce.addEventListener("change", () => preference(!reduce.matches));
  document.addEventListener("visibilitychange", play);

  // The reference plane is the 640 × 360 composition, not the viewport.
  const {sin,cos,PI} = Math, tau = PI*2;
  const phase = n => n - Math.floor(n);
  const seed = i => phase(sin(i*53.17+22.1)*2178.4);
  function stroke(x,y,u,v,color,width=.65) {
    ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(u,v);
    ctx.lineWidth=width; ctx.strokeStyle=color; ctx.stroke();
  }
  function shape(path,fill) {
    ctx.fillStyle=fill; ctx.fill(path);
  }
  function glow(x,y,r,color,power) {
    ctx.save();
    ctx.globalAlpha=power;
    ctx.globalCompositeOperation="screen";
    const grad=ctx.createRadialGradient(x,y,0,x,y,r);
    grad.addColorStop(0,color); grad.addColorStop(1,"transparent");
    ctx.fillStyle=grad;
    ctx.fillRect(x-r,y-r,2*r,2*r);
    ctx.restore();
  }
  function water(t,x,y,w,h,count) {
    ctx.save();
    ctx.lineCap="round";
    for (let i=0;i<count;i++) {
      const k=phase(t*(.28+seed(i)*.47)+seed(i+18));
      const pulse=sin(k*PI)**4;
      const px=x+seed(i+151)*w+4*sin(i+t);
      const py=y+seed(i+67)*h;
      ctx.globalAlpha=.82*pulse;
      stroke(px-4*pulse,py,px+3*pulse,py,"#fffddb",.32+seed(i)*.63);
    }
    ctx.restore();
  }

  function birds(t,span,from,top,scale,color) {
    ctx.save();
    ctx.fillStyle=color;
    for (let i=0; i<5; i++) {
      const k=phase(t/17+i*.066);
      const x=from+span*k, y=top+sin(k*5)*11+12*sin(i*2.4)+2*sin(3*t+i);
      const flap=sin(6*t+1.7*i+.6*sin(t*1.6))*.76+.4;
      const size=scale*(.7+.45*seed(i));
      ctx.save();
      ctx.translate(x,y);
      ctx.rotate(.12*sin(t+i));
      ctx.scale(size,size);
      ctx.globalAlpha=Math.min(1,8*k,8*(1-k));
      ctx.beginPath();
      ctx.moveTo(-7,-4*flap);
      ctx.quadraticCurveTo(-3,-1-3*flap,0,0);
      ctx.quadraticCurveTo(3,-2-4*flap,7,-5*flap);
      ctx.quadraticCurveTo(3,-2*flap,0,1.25);
      ctx.quadraticCurveTo(-3,-2*flap,-7,-4*flap);
      ctx.fill(); ctx.restore();
    }
    ctx.restore();
  }

  const wing = new Path2D("M-18-9 20 0-16 6-9 0Z");
  const fold = new Path2D("M-9 0 20 0-6 10Z");
  const point = new Path2D("M-3 5-6 10 20 0Z");
  function morning(t) {
    water(t,358,205,98,12,60);
    // The path leads the eye up from the tower, banks and returns with the breeze.
    const u=t*.38+.7;
    const x=399+57*sin(u), y=78-10*sin(u*2+.4)-5*cos(u);
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(-.26+.16*sin(2*u)+.06*sin(t*2));
    const size=.84+.12*sin(u);
    ctx.scale(size,size*(.9+.15*cos(t*2.1)));
    ctx.shadowColor="#13325755"; ctx.shadowBlur=5;
    shape(wing,"#fffef6");
    ctx.shadowBlur=0;
    shape(fold,"#afc7e1"); shape(point,"#6a8fc0");
    stroke(-9,0,20,0,"#d5e1ea",.4);
    ctx.restore();
    birds(t,225,288,110,.64,"#193c5c");
  }

  const leaf = new Path2D("M0 7 Q-7 1-5-5L-2-3 0-9 3-4 6-6Q7 2 0 7");
  function campus(t) {
    water(t,273,222,216,41,86);
    for(let i=0;i<15;i++) {
      const k=phase(seed(i)+t/(7+seed(i+92)*7));
      const x=110+seed(i+20)*482-84*k+13*sin(k*tau*2+i);
      const y=-10+391*k+6*cos(k*tau*3+i);
      ctx.save();
      ctx.translate(x,y);
      ctx.rotate(i+1.2*sin(k*16+i)+k*3);
      const size=.3+.65*seed(i+22);
      ctx.scale(size*cos(k*13+i),size);
      shape(leaf,["#c1c849","#e6c660","#89ae40","#eacc79"][i%4]);
      stroke(0,9,0,-4,"#645e27",.65);
      ctx.restore();
    }
    for (let i=0;i<5;i++) {
      const k=phase(t*.36+i/5);
      ctx.save();
      ctx.strokeStyle="#fff7bd";
      ctx.globalAlpha=.45*sin(k*PI);
      ctx.lineWidth=.62;
      ctx.beginPath();
      ctx.ellipse(300+i*36,230+13*sin(i*3.8),k*17,k*3,0,0,tau);
      ctx.stroke(); ctx.restore();
    }
  }

  function seaside(t) {
    water(t,314,125,143,21,62);
    birds(t,190,325,53,.86,"#fffdf1");
    // A small two-sail dinghy and its wake, moving only within the window.
    const k=phase(t/36+.29);
    ctx.save();
    ctx.translate(326+135*k,131+.45*sin(t*3));
    ctx.globalAlpha=Math.min(1,14*k,12*(1-k));
    stroke(-18,2,1,1,"#fffbea99",.55);
    ctx.rotate(.04*sin(t*3));
    shape(new Path2D("M-6 0 H6 L4 2 H-4Z"),"#294457");
    shape(new Path2D("M0-12 V-1 H-5Z M1-9 L5-1 H1Z"),"#fff8dc");
    ctx.restore();
    // Steam from the cup.
    for(let i=0;i<3;i++){
      ctx.save();
      ctx.lineWidth=.78+i*.29; ctx.lineCap="round";
      ctx.strokeStyle="#fffcf4";
      ctx.globalAlpha=.26+.1*sin(2*t+i);
      ctx.beginPath();
      for(let j=0;j<38;j++)ctx.lineTo(516+5*i+(j*.16)*sin(j*.22-2*t+i),253-j);
      ctx.stroke(); ctx.restore();
    }
  }

  function train(t) {
    water(t,173,217,113,27,63);
    for (const x of [506,559]) {
      const light = .76+.16*sin(t*2);
      glow(x,213,20,"#ffb242",light);
      glow(x,213,8,"#fff48c",light);
      ctx.save();
      const beam=ctx.createLinearGradient(x,213,x+74,242);
      beam.addColorStop(0,"#ffd38438"); beam.addColorStop(1,"#fff7cc00");
      ctx.fillStyle=beam;
      ctx.beginPath();
      ctx.moveTo(x,210);ctx.lineTo(x+92,216);ctx.lineTo(x+78,261);ctx.lineTo(x,216);
      ctx.fill();ctx.restore();
    }
    // Warm light rolls along the train windows and the rails.
    for(let i=0;i<12;i++) {
      const k=i/12;
      glow(312+174*k,205-12*k,6+8*k,"#ffb343",.28+.24*sin(7*k-t*3));
    }
    const u=phase(t/3);
    const rail=265+40*u*u;
    const x=301+350*u;
    stroke(x,rail,x+32,rail+8*u,"#ffe294b3",.75);
    glow(x+32,rail+8*u,4,"#ffe0af",.7);
    birds(t,212,325,88,.7,"#4b3443");
  }

  const flower=new Path2D("M0 0Q-7-3-3-7L0-6 2-8Q7-4 0 0");
  function friends(t) {
    for(const [x,y] of [[289,130],[459,142],[543,136]]) {
      glow(x,y,49,"#ff902c",.43+.1*sin(t*2+x)+.035*sin(9*t));
    }
    // Small glowing insects gather in the shadow of the trees.
    for(let i=0;i<32;i++){
      const x=210+360*seed(i)+9*cos(t*.72+i*6.8);
      const y=139+164*seed(i+17)+12*sin(t*.78+i);
      const a=(.5+.5*sin(t*1.5+17*i))**2;
      glow(x,y,4.6,"#ffd377",.75*a);
      glow(x,y,1.5,"#fffebc",a);
    }
    for(let i=0;i<9;i++){
      const k=phase(t/(9+3*seed(i))+seed(i));
      ctx.save();
      ctx.translate(373+300*seed(i+3)-k*130+20*sin(k*9+i),-5+k*380);
      ctx.rotate(i+10*k); ctx.scale(.62,.62*sin(k*14));
      shape(flower,i%2?"#ed7942":"#efb453"); ctx.restore();
    }
  }

  const pane = new Path2D("M378 0H601V138H552Q528 102 433 124L422 164L378 137Z M622 0H640V157H622Z");
  const screen = new Path2D("M446 137 Q476 126 532 134L530 218L440 213Z");
  function rain(t) {
    ctx.save();
    ctx.clip(pane);
    for(let i=0;i<145;i++) {
      const u=phase(t*(1.65+seed(i)*1.6)+seed(i+42));
      const x=378+seed(i+12)*279-20*u, y=-12+u*187;
      stroke(x,y,x-1,y+6+seed(i+5)*11,"#b2cdff70",.28+seed(i)*.34);
    }
    for(let i=0;i<36;i++) {
      const x=390+seed(i+22)*204;
      const y=phase(seed(i)+t*(.05+.1*seed(i+3)))*160;
      stroke(x,y,x-.5,y+3,"#f4efff96",.67);
    }
    ctx.restore();
    ctx.save();
    ctx.clip(screen);
    for(let y=130;y<220;y+=2) stroke(432,y,534,y+2,"#10325c47",.54);
    const scan=130+phase(t/4)*95;
    stroke(434,scan,534,scan+1,"#b2fbff24",6);
    const x=450+phase(t/10)*87;
    ctx.fillStyle="#ffefde";
    ctx.fillRect(x,148,1.5,5);ctx.fillRect(x-1.5,149.5,4.5,1.5);
    ctx.restore();
    glow(476,179,72,"#56d6e1",.13+.045*sin(4*t));
    glow(299,137,42,"#ffaa48",.4+.05*sin(3*t));
  }

  const stars=[[333,82],[356,72],[375,79],[404,60],[432,68],[420,87],[390,92],[375,79]];
  function observatory(t) {
    ctx.save();
    ctx.beginPath(); ctx.ellipse(435,126,153,136,0,0,tau); ctx.clip();
    for (let i=0;i<84;i++) {
      const x=286+seed(i+31)*305, y=seed(i)*134;
      const light=(1+sin(t*(1.4+seed(i)*2.5)+i))*.5;
      glow(x,y,2.8,"#bbdeff",light*.74);
      if(i%7===0) {
        stroke(x-3*light,y,x+3*light,y,"#fffee9ac",.5);
        stroke(x,y-4*light,x,y+4*light,"#fffee9dd",.55);
      }
    }
    const trace=phase(t/13)*15;
    ctx.globalAlpha=Math.min(1,(15-trace)/3);
    for(let i=0;i<stars.length && i<=trace;i++) {
      const [x,y]=stars[i];
      glow(x,y,2.7,"#fff6d4",1);
      if(i===stars.length-1)break;
      const [u,v]=stars[i+1], k=Math.min(1,trace-i);
      stroke(x,y,x+(u-x)*k,y+(v-y)*k,"#fdf7d68a",.44);
    }
    ctx.globalAlpha=1;
    const k=phase((t+.2)/6)*5;
    if(k<1){
      const x=563-164*k,y=6+100*k;
      const tail=ctx.createLinearGradient(x,y,x+47,y-29);
      tail.addColorStop(0,"#ffffe8");tail.addColorStop(1,"#fff5ca00");
      ctx.globalAlpha=sin(k*PI);
      stroke(x,y,x+47,y-29,tail,.8);glow(x,y,4,"#fff6d7",.8);
    }
    ctx.restore();
    glow(570,223,43,"#ffb948",.49+.06*sin(2*t));
  }

  const effects={morning, campus, blog:seaside, station:train, friends, os:rain, observatory};
  function draw(t) {
    if(!ctx) return;
    ctx.clearRect(-1,-1,642,362);
    effects[sections[current].id](t);
  }

  preference(motion);
  sync();
  new ResizeObserver(() => { sync(); resize(); }).observe(document.body);
  window.addEventListener("resize", () => { sync(); resize(); });
  nav.hidden = false;
  document.querySelector(".controls").hidden = false;
  root.classList.add("ready");

  // Old bookmarks land on the final chapter and its link to Status.
  if (/^#(purpose|changelog|directory|branch-[a-z]+)$/.test(location.hash)) {
    sections.at(-1).scrollIntoView({ behavior:"instant" });
  }
})();

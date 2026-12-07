const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-header .nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
  });
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Buka menu");
    });
  });
}

if (menuButton && nav) {
  const closeMenu = () => { nav.classList.remove("open"); menuButton.setAttribute("aria-expanded","false"); menuButton.setAttribute("aria-label","Buka menu"); };
  document.addEventListener("keydown", event => { if(event.key === "Escape" && nav.classList.contains("open")) { closeMenu(); menuButton.focus(); } });
  document.addEventListener("click", event => { if(!nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu(); });
  window.matchMedia("(max-width: 1000px)").addEventListener("change", closeMenu);
}


// Progressive enhancement: horizontally swipe activities or expand the full gallery.
(() => {
  const grid=document.getElementById("gallery-grid");
  const controls=document.getElementById("gallery-controls");
  const slideNav=document.getElementById("gallery-slide-nav");
  const prev=document.getElementById("gallery-prev");
  const next=document.getElementById("gallery-next");
  const position=document.getElementById("gallery-position");
  const toggle=document.getElementById("gallery-toggle");
  if(!grid||!controls||!slideNav||!prev||!next||!position||!toggle)return;
  const cards=Array.from(grid.querySelectorAll(":scope > .doc-card"));
  if(cards.length===0)return;
  if(cards.length===1)return;
  let expanded=false,frame=0;
  const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
  const maxScroll=()=>Math.max(0,grid.scrollWidth-grid.clientWidth);
  const offsets=()=>{
    const first=cards[0].getBoundingClientRect().left;
    return cards.map(card=>card.getBoundingClientRect().left-first);
  };
  const scrollToOffset=(left,instant=false)=>grid.scrollTo({left:Math.max(0,Math.min(left,maxScroll())),behavior:instant||motion.matches?"instant":"smooth"});
  function update(){
    frame=0;
    if(expanded)return;
    const max=maxScroll();
    const current=Math.max(0,grid.scrollLeft);
    const starts=offsets();
    const viewEnd=current+grid.clientWidth;
    const visible=starts.map((start,i)=>({i,start,end:start+cards[i].getBoundingClientRect().width}))
      .filter(card=>card.end>current+2&&card.start<viewEnd-2);
    const first=visible.length?visible[0].i+1:1;
    const last=visible.length?visible[visible.length-1].i+1:first;
    const label=(first===last?String(first):first+"–"+last)+" / "+cards.length+" kegiatan";
    if(position.textContent!==label)position.textContent=label;
    prev.disabled=current<=2;
    next.disabled=current>=max-2;
    slideNav.hidden=max<=2;
    // No need to toggle when every card already fits.
    toggle.hidden=max<=2;
    controls.hidden=max<=2;
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(update);}
  function move(direction){
    if(expanded)return;
    const current=grid.scrollLeft,starts=offsets(),max=maxScroll();
    const target=direction>0?starts.find(start=>start>current+3):starts.slice().reverse().find(start=>start<current-3);
    scrollToOffset(target===undefined?(direction>0?max:0):target);
  }
  function setExpanded(value){
    expanded=value;
    grid.classList.toggle("is-carousel",!expanded);
    if(expanded){
      grid.removeAttribute("tabindex");grid.removeAttribute("aria-label");
      slideNav.hidden=true;controls.hidden=false;toggle.hidden=false;
      toggle.textContent="Kembali ke slide";
    }else{
      grid.tabIndex=0;grid.setAttribute("aria-label","Dokumentasi kegiatan, gunakan panah kiri dan kanan untuk menggeser");
      toggle.textContent="Lihat semua dokumentasi";
      scrollToOffset(0,true);schedule();
    }
  }
  prev.addEventListener("click",()=>move(-1));
  next.addEventListener("click",()=>move(1));
  toggle.addEventListener("click",()=>setExpanded(!expanded));
  grid.addEventListener("scroll",schedule,{passive:true});
  grid.addEventListener("keydown",event=>{
    if(expanded||event.target!==grid)return;
    if(event.key==="ArrowLeft"||event.key==="ArrowRight"){
      event.preventDefault();move(event.key==="ArrowRight"?1:-1);
    }
    if(event.key==="Home"||event.key==="End"){
      event.preventDefault();scrollToOffset(event.key==="Home"?0:maxScroll());
    }
  });
  window.addEventListener("resize",schedule,{passive:true});
  if(typeof ResizeObserver==="function")new ResizeObserver(schedule).observe(grid);
  setExpanded(false);
})();

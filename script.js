function switchTab(name,btn){
    document.querySelectorAll('.mp').forEach(p=>p.classList.remove('active'));
    document.querySelectorAll('.mtb').forEach(b=>b.classList.remove('active'));
    document.getElementById('tab-'+name).classList.add('active');
    btn.classList.add('active');
  }
  function handleSubmit(){
    const m=document.getElementById('smsg');
    m.style.display='block';
    setTimeout(()=>m.style.display='none',5000);
  }
  // Scroll fade-in
  const obs=new IntersectionObserver((entries)=>{entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('vis');});},{threshold:.08});
  document.querySelectorAll('.fu').forEach(el=>obs.observe(el));
  // Back to top
  const btt=document.getElementById('btt');
  window.addEventListener('scroll',()=>btt.classList.toggle('show',window.scrollY>400));
  // Active nav
  const secs=document.querySelectorAll('section[id]');
  const nls=document.querySelectorAll('.nav-link');
  window.addEventListener('scroll',()=>{
    let cur='';
    secs.forEach(s=>{if(window.scrollY>=s.offsetTop-140)cur=s.id;});
    nls.forEach(l=>{l.style.color=l.getAttribute('href')==='#'+cur?'var(--pink-deep)':'';});
  });
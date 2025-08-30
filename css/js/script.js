/* Common helpers */
function setActive(name){
  document.querySelectorAll('.nav-link').forEach(a=>{
    if(a.textContent.trim()===name){ a.classList.add('active'); }
  });
}
document.getElementById('year') && (document.getElementById('year').textContent = new Date().getFullYear());

/* Menu filtering */
document.querySelectorAll('[data-filter]').forEach(btn=>{
  btn.addEventListener('click', e=>{
    document.querySelectorAll('[data-filter]').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.filter;
    document.querySelectorAll('.menu-item').forEach(card=>{
      card.style.display = (cat==='all' || card.dataset.category===cat) ? '' : 'none';
    });
  });
});

/* Forms validation */
function enableValidation(formId){
  const form = document.getElementById(formId);
  if(!form) return;
  form.addEventListener('submit', (event) => {
    if (!form.checkValidity()) {
      event.preventDefault();
      event.stopPropagation();
    }else{
      event.preventDefault();
      alert('Thanks! Your submission has been received. (Demo)');
      form.reset();
    }
    form.classList.add('was-validated');
  }, false);
}
enableValidation('contactForm');
enableValidation('reserveForm');

/* Gallery modal */
const gallery = document.querySelectorAll('.gallery-item');
const modal = document.getElementById('imgModal');
const modalImg = document.getElementById('modalImg');
if(gallery && modal && modalImg){
  gallery.forEach(item=>{
    item.addEventListener('click', (e)=>{
      e.preventDefault();
      modalImg.src = item.dataset.img;
      const bsModal = new bootstrap.Modal(modal);
      bsModal.show();
    });
  });
}

/* Back to top button */
const backTop = document.createElement('button');
backTop.className = 'btn btn-primary position-fixed';
backTop.style.cssText = 'right:16px;bottom:16px;border-radius:999px;display:none;z-index:1050';
backTop.setAttribute('aria-label','Back to top');
backTop.innerHTML = '↑';
document.body.appendChild(backTop);
window.addEventListener('scroll',()=>{
  backTop.style.display = window.scrollY>400 ? 'block':'none';
});
backTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

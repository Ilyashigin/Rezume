const text='QA Engineer / Software Tester';
const el=document.getElementById('typing');
let i=0;
(function type(){
 if(i<text.length){
  el.innerHTML+=text.charAt(i++);
  setTimeout(type,70);
 }
})();

const observer=new IntersectionObserver(entries=>{
 entries.forEach(entry=>{
  if(entry.isIntersecting){
   entry.target.classList.add('active');
  }
 });
});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));


// Кнопка "Наверх"

const scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {

 if (window.scrollY > 300) {
  scrollBtn.classList.add("show");
 } else {
  scrollBtn.classList.remove("show");
 }

});

scrollBtn.addEventListener("click", () => {

 window.scrollTo({
  top: 0,
  behavior: "smooth"
 });

});
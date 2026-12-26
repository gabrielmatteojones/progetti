const menuButton=document.querySelector(".menu-toggle");
const navigation=document.querySelector(".navigation");
if(menuButton&&navigation){
 menuButton.addEventListener("click",()=>{
  const open=navigation.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded",String(open));
  menuButton.setAttribute("aria-label",open?"Chiudi il menu":"Apri il menu");
 });
 navigation.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  navigation.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded","false");
  menuButton.setAttribute("aria-label","Apri il menu");
 }));
}
document.querySelectorAll(".filter").forEach(button=>button.addEventListener("click",()=>{
 document.querySelectorAll(".filter").forEach(item=>item.classList.remove("active"));
 button.classList.add("active");
 const selected=button.dataset.filter;
 document.querySelectorAll(".project-card").forEach(card=>{
  card.hidden=selected!=="all"&&card.dataset.category!==selected;
 });
}));
const year=document.querySelector("#year");
if(year)year.textContent=new Date().getFullYear();
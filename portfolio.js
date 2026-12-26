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
const projectInfo={arena:{title:"Arena Giovani",kicker:"01 / Community · Online",description:"Un progetto dedicato alla comunità, alle iniziative e alla partecipazione giovanile.",focus:"Comunità e partecipazione",stage:"Progetto online",url:"/progetti/arenagiovani/"},upid:{title:"UPID",kicker:"02 / Organizzazione · Online",description:"Un progetto in cui identità e comunicazione accompagnano un'organizzazione e le sue attività.",focus:"Identità e comunicazione",stage:"Progetto online",url:"/progetti/upid/"},bibliotecando:{title:"Bibliotecando",kicker:"03 / Cultura · Online",description:"Un progetto legato alla cultura e alla conoscenza, pensato per dare forma e visibilità a un'iniziativa culturale.",focus:"Cultura e conoscenza",stage:"Progetto online",url:"/progetti/bibliotecando/"},playbook:{title:"Progetto Playbook",kicker:"04 / Concept · In sviluppo",description:"Un progetto in fase di sviluppo che esplora metodo, strategia e identità. La scheda verrà arricchita con obiettivi, processo e risultati quando il progetto sarà definito.",focus:"Strategia, identità e metodo",stage:"Concept in sviluppo",url:""},inspired:{title:"Inspired by Gabriel",kicker:"05 / Progetto personale · In sviluppo",description:"Uno spazio creativo personale per raccogliere ricerca visiva, sperimentazioni e progetti. È anche il nome del mio percorso freelance e del mio sito professionale.",focus:"Ricerca e direzione creativa",stage:"In sviluppo",url:"https://inspiredbygabriel.com"}};
const projectDialog=document.querySelector(".project-dialog");
if(projectDialog){const closeDialog=()=>projectDialog.close();projectDialog.querySelector(".dialog-close").addEventListener("click",closeDialog);projectDialog.addEventListener("click",event=>{if(event.target===projectDialog)closeDialog()});document.querySelectorAll(".project-open").forEach(button=>button.addEventListener("click",()=>{const data=projectInfo[button.closest("[data-project]").dataset.project];if(!data)return;projectDialog.querySelector(".dialog-kicker").textContent=data.kicker;projectDialog.querySelector("#dialog-title").textContent=data.title;projectDialog.querySelector(".dialog-description").textContent=data.description;projectDialog.querySelector(".dialog-details").innerHTML="<div><span>Focus</span><strong>"+data.focus+"</strong></div><div><span>Stato</span><strong>"+data.stage+"</strong></div>";const visit=projectDialog.querySelector(".dialog-visit");visit.hidden=!data.url;if(data.url)visit.href=data.url;projectDialog.showModal()}))}

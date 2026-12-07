const apps = [
  {name:"XBOX", icon:"X", style:"green", category:"Sosial"},
  {name:"Riot Mobile", icon:"▥", style:"red", dot:true, category:"Sosial"},
  {name:"Kyou", icon:"K", style:"blue", category:"Sosial"},
  {name:"X", icon:"𝕏", style:"blue", category:"Sosial"},
  {name:"Twitch", icon:"▣", style:"blue", dot:true, category:"Sosial"},
  {name:"Reddit", icon:"●", style:"blue", category:"Sosial"},
  {name:"Facebook", icon:"f", style:"blue", dot:true, category:"Sosial"},
  {name:"Spotify", icon:"≋", style:"blue", category:"Sosial"},
  {name:"GitHub", icon:"●", style:"blue", category:"Sosial"},
  {name:"Steam", icon:"◉", style:"blue", category:"Sosial"},
  {name:"Crunchyroll", icon:"◔", style:"blue", category:"Sosial"},
  {name:"Telegram", icon:"➤", style:"blue", dot:true, category:"Sosial"},
  {name:"Bluesky", icon:"✦", style:"blue", dot:true, category:"Sosial"},
  {name:"PS App", icon:"◩", style:"blue", dot:true, category:"Sosial"},
  {name:"PayPal", icon:"P", style:"dark", category:"Sosial"},
  {name:"Battle.net", icon:"✥", style:"blue", dot:true, category:"Sosial"},
  {name:"Epic Games", icon:"EPIC", style:"black", category:"Sosial"},
  {name:"Spotify", icon:"≋", style:"blue", category:"Musik"},
  {name:"YouTube Music", icon:"▶", style:"red", category:"Musik"},
  {name:"ChatGPT", icon:"✳", style:"dark", category:"AI"},
  {name:"Gemini", icon:"✦", style:"blue", category:"AI"},
  {name:"Winlator", icon:"W", style:"dark", category:"Emulator"}
];
let activeCategory = "Sosial";
const grid = document.querySelector("#appGrid");

function render(){
  grid.innerHTML = "";
  apps.filter(app=>app.category===activeCategory).forEach(app=>{
    const tile=document.createElement("div");
    tile.className="app-tile";
    const icon=document.createElement("div");
    icon.className=`app-icon ${app.style||"blue"}`;
    icon.textContent=app.icon;
    const label=document.createElement("div");
    label.className="app-label";
    if(app.dot){const dot=document.createElement("span");dot.className="dot";dot.textContent="•";label.append(dot);}
    label.append(document.createTextNode(app.name));
    tile.append(icon,label);
    grid.append(tile);
  });
}
document.querySelectorAll(".tab").forEach(tab=>tab.addEventListener("click",()=>{
  activeCategory=tab.dataset.category;
  document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t===tab));
  render();
}));
const dialog=document.querySelector("#addDialog");
document.querySelector("#addBtn").addEventListener("click",()=>dialog.showModal());
document.querySelector("#closeDialog").addEventListener("click",()=>dialog.close());
document.querySelector("#addForm").addEventListener("submit",e=>{
  e.preventDefault();
  const name=document.querySelector("#appName").value.trim();
  const icon=document.querySelector("#appIcon").value.trim()||"📱";
  const category=document.querySelector("#appCategory").value;
  if(!name)return;
  apps.push({name,icon,category,style:"blue"});
  activeCategory=category;
  document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t.dataset.category===category));
  e.target.reset();dialog.close();render();
});
render();
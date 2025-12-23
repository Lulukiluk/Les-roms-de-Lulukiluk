const list=document.getElementById("game-list");
if(list){games.forEach(g=>{const d=document.createElement("div");
d.className="game";d.innerHTML=`<h3>${g.name}</h3><p>${g.console}</p>`;
d.onclick=()=>location.href=`game.html?id=${g.id}`;list.appendChild(d);});}
const page=document.getElementById("game-page");
if(page){const id=new URLSearchParams(location.search).get("id");
const g=games.find(x=>x.id===id);
page.innerHTML=`<h2>${g.name}</h2><p>${g.desc.fr}</p>
<a class="download-btn" href="${g.rom}" download>Télécharger</a>`;}
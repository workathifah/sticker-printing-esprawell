(function(){var d=document,st=d.getElementById("stk");if(!st)return;
var s={shape:"circle",color:"#C61017",cn:"Red",finish:"Gloss"};
function txt(){var v=d.getElementById("bt").value.trim()||"YOUR BRAND";d.getElementById("stkt").textContent=v.toUpperCase()}
d.getElementById("bt").addEventListener("input",txt);
d.addEventListener("click",function(e){
var b=e.target.closest?e.target.closest("[data-g] [data-v]"):null,i,g;
if(b){var grp=b.parentNode.getAttribute("data-g");g=b.parentNode.children;for(i=0;i<g.length;i++)g[i].classList.toggle("on",g[i]===b);
if(grp==="shape"){s.shape=b.getAttribute("data-v");st.className="stk "+s.shape+(s.finish==="Gloss"?" gloss":"")}
if(grp==="color"){s.color=b.getAttribute("data-v");s.cn=b.getAttribute("aria-label");st.style.background=s.color;st.style.color=b.getAttribute("data-fg")}
if(grp==="finish"){s.finish=b.getAttribute("data-v");st.classList.toggle("gloss",s.finish==="Gloss")}}
var p=e.target.closest?e.target.closest("[data-prefill]"):null;
if(p){var m=d.querySelector("#quote [data-l=Message]");if(m)m.value='Sticker idea: '+s.shape+', '+s.cn+', '+s.finish+', text "'+(d.getElementById("bt").value.trim()||"YOUR BRAND")+'"'}});
})();

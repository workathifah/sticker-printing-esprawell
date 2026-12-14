(function(){
var d=document,h=d.documentElement;
window.CFG={wa:"60174123788",email:"esprawell2007@gmail.com"};
window.sendQuote=function(btn){
var f=btn.closest(".form"),els=f.querySelectorAll("[data-l]"),lines=[],data={},ok=true,i;
for(i=0;i<els.length;i++){var e=els[i],v=e.value.trim(),l=e.getAttribute("data-l");
data[l]=v;lines.push(l+": "+v);if(e.hasAttribute("required")&&!v)ok=false}
var fm=f.querySelector(".fm");
if(!ok){fm.textContent="Please enter your name and phone number.";return}
fm.textContent="";
var prod=f.getAttribute("data-product");
var msg="Hi Esprawell, I would like a quote for "+prod+".\n"+lines.join("\n");
data._subject="New "+prod+" enquiry";
try{fetch("https://formsubmit.co/ajax/"+CFG.email,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(data)}).catch(function(){})}catch(x){}
window.open("https://wa.me/"+CFG.wa+"?text="+encodeURIComponent(msg),"_blank");
};
var inFrame=false;try{inFrame=window.self!==window.top}catch(x){inFrame=true}
/* tabs */
d.addEventListener("click",function(e){
var t=e.target.closest?e.target.closest("[data-tab]"):null;if(!t)return;
var w=t.closest(".tabwrap");if(!w)return;var k=t.getAttribute("data-tab"),i;
var a=w.querySelectorAll("[data-tab]"),p=w.querySelectorAll("[data-pane]");
for(i=0;i<a.length;i++)a[i].classList.toggle("on",a[i]===t);
for(i=0;i<p.length;i++)p[i].classList.toggle("on",p[i].getAttribute("data-pane")===k);
});
/* sticky bar */
var sb=d.querySelector(".sbar");
if(sb&&!inFrame){window.addEventListener("scroll",function(){sb.classList.toggle("show",(window.pageYOffset||0)>500)},{passive:true})}
if(inFrame)return;
/* reveal on scroll + count up (hidden state comes from CSS via html.js set in <head>) */
if(!h.classList.contains("js"))return;
var sel=".sec h2,.sec .lead,.card,.step,.tile,.pain,.bcard,.picker,.finder,.builder,.planner,.tl,details,.tabwrap,.stat,.split";
var els=d.querySelectorAll(sel),i;
for(i=0;i<els.length;i++){var el=els[i];
var idx=Array.prototype.indexOf.call(el.parentNode.children,el);el.style.transitionDelay=Math.min(idx,6)*70+"ms";
el.addEventListener("transitionend",function(ev){if(ev.propertyName==="opacity"){this.classList.add("done");this.style.transitionDelay=""}})}
function cu(el){var t=parseFloat(el.getAttribute("data-count")),suf=el.getAttribute("data-suf")||"",s=null;
function f(ts){if(!s)s=ts;var p=Math.min((ts-s)/1400,1);el.textContent=Math.round(t*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
var cs=d.querySelectorAll("[data-count]");
for(i=0;i<cs.length;i++){cs[i].textContent="0"+(cs[i].getAttribute("data-suf")||"")}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("shown");io.unobserve(e.target)}})},{threshold:.12});
var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){cu(e.target);cio.unobserve(e.target)}})},{threshold:.5});
for(i=0;i<els.length;i++)io.observe(els[i]);
for(i=0;i<cs.length;i++)cio.observe(cs[i]);
setTimeout(function(){for(i=0;i<els.length;i++)els[i].classList.add("shown")},6000);
})();

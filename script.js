document.getElementById("year").textContent=new Date().getFullYear();
const menu=document.getElementById("menu");
const links=document.getElementById("links");
menu.addEventListener("click",()=>links.classList.toggle("show"));
links.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>links.classList.remove("show")));

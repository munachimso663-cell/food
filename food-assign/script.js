const hamburger = document.querySelector(".hamburger")
const navlist = document.getElementById("links")


hamburger.addEventListener("click",()=>{
    navlist.classList.toggle("nav-link")
})
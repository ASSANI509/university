const navBar = [...document.querySelectorAll("nav")]


navBar.forEach(nav => {
    const navHeight = nav.getBoundingClientRect().height
   
    
    window.addEventListener("scroll",function(){
        let pageScroll = window.scrollY

        pageScroll > navHeight ?
        nav.classList.add("sticky") :
        nav.classList.remove("sticky")

    })
 
})

// let menuNav = false

// function togglemenu(){

//     const menu = document.getElementById("menu")

//     if (!menuNav) {
//     menu.style.display = "block";
//     menuNav = true;
//     } 
//     else {
//     menu.style.display = "none";
//     menuNav = false;
//     }

// }


function togglemenu() {
  const menu = document.getElementById('menu');
  menu.classList.toggle('active');
}



 



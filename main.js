
let container_card_statistique =document.querySelector(".container_card_statistique")

let cards_statistiques = [
    {
        p: "ETUDIANTS",
        id:1
    },

    {
        p: "ENSEIGNANTS",
        id:2
    },

    {
        p: "OUVRIERS",
        id:3
    },
]

let getcards_statistiques =""

cards_statistiques.forEach((cards_statistique)=>{

    getcards_statistiques +=`<div class="card_statistique">
                    <div class="nombre_statistique">
                    
                    </div>
                    <div class="desrciption_statistique">
                        
                        <h2> ${cards_statistique.p} </h2>
                    </div>
                </div>`
})

container_card_statistique.innerHTML = getcards_statistiques





let nombre_statistique = document.querySelectorAll(".nombre_statistique")
let min = 0
let max = 600

let intervale =setInterval(()=>{

    if(min<max){
        min++
        nombre_statistique.forEach(nombre => {
            nombre.innerHTML = min
        })  
    }
    else{
        clearInterval(intervale)
    }
}, )




let allcards_departements = [
    {
        h:"INFORMATIQUE",
        texte:"En maîtrisant l'informatique, tu auras un impact significatif sur le monde et tu pourras participer à des projets passionnants."
    },
    {
        h:"SANTE PUBLIQUE",
        texte:"Faire partie de la solution est une source de fierté et d'épanouissement Votre travail en santé publique a un impact positif sur le monde qui vous entoure"
    },
     {
        h:"DEVELOPPEMENT",
        texte:"La volonté de persévérer est ton plus grand atout, Le succès ne vient pas en rêvant, mais en agissant."
    },

]

const cards_departements = document.querySelector(".cards_departements")

let getcards_departements = ""

allcards_departements.forEach((allcard_departements)=>{

    getcards_departements +=` <div class="under_cards_departement">

                        <div class="icone_departement">

                        </div>

                        <div class="descrpt_departement">
                            <i class="fa-solid fa-desktop"></i>
                            <h1> ${allcard_departements.h} </h1>
                            <p> ${allcard_departements.texte} </p>
                        </div>

                    </div>`

})

cards_departements.innerHTML = getcards_departements


let container_etudiant = document.querySelector(".container_etudiant")

let cardscontainer_etudiant = [
    {
        image:"https://previews.123rf.com/images/michaeljung/michaeljung1302/michaeljung130200071/17718240-group-of-african-university-students-in-computer-room.jpg",
        under_title_p: "le 29 Juillet 2023",
        titre: "INFORMATIQUE",
        paragraphe: "étudient les sciences et technologies de l'information, incluant le développement de logiciels, la gestion de réseaux, la sécurité informatique, et bien d'autres domaines", 
        prix: "800$"  
    },

    {
        image:"https://www.burundi.campusfrance.org/sites/pays/files/burundi/styles/mobile_visuel_principal_page/public/MDECIN%20AFRICAINE_0.jpg?itok=WRlBHTC1",
        under_title_p: "le 29 Juillet 2023",
        titre: "SANTE PUBLIQUE",
        paragraphe: " Ils acquièrent des connaissances en épidémiologie, biostatistiques, économie de la santé, droit, sociologie, et bien d'autres domaines, pour comprendre les déterminants de la santé et agir sur eux. ", 
        prix: "450$"  
    },

    {
        image:"https://lafortunerdc.net/wp-content/uploads/2024/08/IMG-20240808-WA0024-1.jpg",
        under_title_p: "le 29 Juillet 2023",
        titre: "DEVELOPPEMENT",
        paragraphe: "Il vise à rassembler les jeunes pour réfléchir et agir ensemble pour un monde plus juste. Le réseau, porté par et pour les jeunes, encourage le partage d'expériences, la mutualisation des initiatives et la formation aux enjeux de la solidarité internationale. ", 
        prix: "400$" 
    },

]

let getcardscontainer_etudiant = ""

cardscontainer_etudiant.forEach((cardscontainer_etudiants)=>{

    getcardscontainer_etudiant +=`<div class="cards_etudiant">

                    <div class="img_etudiant">
                        <img src=" ${cardscontainer_etudiants.image} " alt="">
                    </div>

                    <div class="under_title">
                        <p class="under_title_p">

                        ${cardscontainer_etudiants.under_title_p}
                           
                        </p>
                    </div>

                    <div class="under_title2">
                        <h1> ${cardscontainer_etudiants.titre} </h1>
                    </div>

                    <div class="descrpt_etudiant">
                        <p> ${cardscontainer_etudiants.paragraphe} </p>
                    </div>

                    <div class="icon_etudiant">

                    </div>

                    <div class="btn_prix_etudiant">

                        <div class="btn_etudiant">
                            <button class="btn_etudiant">
                                <a href="">voir</a>
                            </button>
                        </div>
                        <div class="prix_etudiant">
                            <h1> ${cardscontainer_etudiants.prix} </h1>
                        </div>

                    </div>

                </div>`
})

container_etudiant.innerHTML = getcardscontainer_etudiant

let container_enseignants = document.querySelector(".container_enseignants")

let cardscontainer_enseignants = [
    {
        img: "",
        h1 : "",
        p: ""
    },
     {
        img: "",
        h1 : "",
        p: ""
    },
     {
        img: "",
        h1 : "",
        p: ""
    },
     {
        img: "",
        h1 : "",
        p: ""
    },
]

let getcardscontainer_enseignants =""

cardscontainer_enseignants.forEach((cards_enseignant)=>{

    getcardscontainer_enseignants +=` <div class="cards_enseignants">

                    <div class="img_enseignant">
                        <img src=" ${cards_enseignant.img} " alt="">
                    </div>

                     <div class="descipt_enseignant">
                        <h1> ${cards_enseignant.h1} </h1>
                    </div>

                    <div class="contenu_enseignat">
                        <p> ${cards_enseignant.p} </p>
                    </div>

                   

                </div>`
})

container_enseignants.innerHTML = getcardscontainer_enseignants


// let container_bibliotheque = document.querySelector(".container_bibliotheque")

// let cardscontainer_bibliotheque = [
//     {
//         img: "",
//         p   : ""
//     },

//     {
//         img: "",
//         p   : ""
//     },

//     {
//         img: "",
//         p   : ""
//     },

//     {
//         img: "",
//         p   : ""
//     },

//     {
//         img: "",
//         p   : ""
//     }
// ]

// let getcardscontainer_bibliotheque = ""

// cardscontainer_bibliotheque.forEach((cardcontainer_bibliotheque)=>{

//     getcardscontainer_bibliotheque +=`  <div class="cards_bibliotheque">
                    
//                     <div class="img_bibliotheque">
//                         <img src="  ${cardcontainer_bibliotheque.img} " alt="">
//                     </div>

//                     <div class="descript_biblio">
//                         <p> ${cardcontainer_bibliotheque.p} </p>
//                     </div>

//                     <p class="h_biblio">
//                         verifier notre site
//                     </p>

//                     <div class="button_icon_biblio">
//                         <button class="btn_biblio">
//                            <a href=""> voir la detail</a>
//                         </button>


//                     </div>


//                 </div>`
// })

// container_bibliotheque.innerHTML = getcardscontainer_bibliotheque
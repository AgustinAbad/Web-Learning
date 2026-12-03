const bton = document.getElementById('contactButton');
const contacto = document.querySelector('.contactoShow');
const btonCancel = document.getElementById('closeButton');
function toggleContact(){
    contacto.classList.toggle('active');
}

bton.addEventListener('click', toggleContact);
btonCancel.addEventListener('click', toggleContact);

/*REVISAR*/
const btonTheme = document.getElementById('changeTheme');
const root = document.documentElement;
const savedTheme = localStorage.getItem("theme");
const image = document.getElementById("imageTheme");
if(savedTheme){
    if(savedTheme === "dark"){
        root.setAttribute("data-theme", savedTheme);
        image.setAttribute("src", "./assets/icons-theme/moon.svg");
    } else {
        root.setAttribute("data-theme", savedTheme);
        image.setAttribute("src", "./assets/icons-theme/sun.svg");
    }
    
}
btonTheme.addEventListener("click", () =>{
    const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme",nextTheme)
    nextTheme === "dark" ? image.setAttribute("src", "./assets/icons-theme/moon.svg") : image.setAttribute("src", "./assets/icons-theme/sun.svg")
    localStorage.setItem("theme", nextTheme)
})


const proyectos = [
    {
        id: 1,
        Titulo: "Proyecto academico en C++",
        descripcion: "Proyecto usando POO y diseño UML para la creacion de software",
        Tecnologias:"C++, GitLab, UML, POO"
    },
    {
      id: 2,
      Titulo: "PortFolio FullStack",
      descripcion: "PortFolio personal FullStack usando tecnologias modernas y manejo de datos",
      Tecnologias:"JavaScript, CSS, HTML, ETC."  
    }
]

const containerProjects = document.getElementById("project-container")
proyectos.forEach(proyecto => {
        const div = document.createElement("div");
        const titulo = document.createElement("h2");
        titulo.textContent = proyecto.Titulo;
        const descripcion = document.createElement("p");
        descripcion.textContent = proyecto.descripcion;
        const tecnologias = document. createElement("p");
        tecnologias.textContent = proyecto.Tecnologias;
        div.append(titulo,descripcion,tecnologias);
        div.classList.add("project");
        containerProjects.append(div);
});


function toggleMenu(){

    const menu = document.getElementById("nav-links");

    menu.classList.toggle("active");

}


// Scroll animation

const sections = document.querySelectorAll(
    ".services, .reviews, .gallery, .contact, .booking"
);


const observer = new IntersectionObserver((entries)=>{

    entries.forEach((entry)=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});


sections.forEach((section)=>{

    section.classList.add("animate");

    observer.observe(section);

});
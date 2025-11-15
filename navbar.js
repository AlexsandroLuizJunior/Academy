const navBar = document.querySelector('.navbar')
const allLi = document.querySelectorAll('li')
const indicator = document.querySelector(".indicator");

allLi.forEach( (li, index) => {

    li.addEventListener("click", e => {
        navBar.querySelector(".active-list").classList.remove("active-list")
        li.classList.add("active-list")

        const indicator = document.querySelector(".indicator")
        indicator.style.transform = `translateX(calc(${index * 90}px))`
    })
})

const link = ["myLink", "myLinkDois", "myLinkTres", "myLinkQuatro"];
const links = link.map(id => document.getElementById(id));

links.forEach(link => {
    if (link) { 
        link.addEventListener("click", function(event) {
            event.preventDefault();
            setTimeout(function() {
                window.location.href = link.href;
            }, 1000); // 1000 milissegundos = 1 segundo
        });
    }
});

function openModal(id) {
    const modal = document.getElementById(id);
    modal.classList.add('open');
    document.body.classList.add('jw-modal-open');
}

// fechar modal atualmente aberto
function closeModal() {
    document.querySelector('.jw-modal.open').classList.remove('open');
    document.body.classList.remove('jw-modal-open');
}

window.addEventListener('load', function() {
    // fechar modais ao clicar em segundo plano
    document.addEventListener('click', event => {
        if (event.target.classList.contains('jw-modal')) {
            closeModal();
        }
    })
})
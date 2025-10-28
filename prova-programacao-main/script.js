// Mostrar/ocultar botão "voltar ao topo"
const btnTopo = document.getElementById("voltarTopo");
window.onscroll = function() {
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    btnTopo.style.display = "block";
  } else {
    btnTopo.style.display = "none";
  }
};

// Ação do botão voltar ao topo
btnTopo.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Destacar menu ativo conforme rolagem
const links = document.querySelectorAll(".menu-link");
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    if (scrollY >= top) {
      current = sec.getAttribute("id");
    }
  });

  links.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }
  });
});

// Animação de aparição ao rolar (scroll reveal simples)
const hiddenElements = document.querySelectorAll(".hidden");
window.addEventListener("scroll", () => {
  hiddenElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add("show");
    }
  });
});
// Animação simples ao rolar a página
const elementos = document.querySelectorAll(".card, .pagina p");
window.addEventListener("scroll", () => {
  elementos.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.style.opacity = 1;
      el.style.transform = "translateY(0)";
    }
  });
});

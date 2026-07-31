/* ===========================
   MENU HAMBÚRGUER
=========================== */
const menuToggle = document.querySelector('.menu-toggle');
const menuCenter = document.querySelector('ul.menu-center');

menuToggle.addEventListener('click', () => {
    menuCenter.classList.toggle('active');
});

menuCenter.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        menuCenter.classList.remove('active');
    });
});


/* ===========================
   TROCAR IMAGENS NO MOBILE
=========================== */
function atualizarImagens() {
    const proj1 = document.getElementById("proj1-img");
    const proj2 = document.getElementById("proj2-img");

    if (!proj1 || !proj2) return; // segurança caso o elemento não exista

    if (window.innerWidth <= 768) {
        proj1.src = "mobile1.png";
        proj2.src = "mobile2.png";
    } else {
        proj1.src = "Image0001.png";
        proj2.src = "Image0002.png";
    }
}

window.addEventListener("DOMContentLoaded", atualizarImagens);
window.addEventListener("resize", atualizarImagens);

/* ===========================
   TROCA IMAGENS DA CAPA POR PÁGINA
=========================== */
function trocarImagemCapa() {

  const capaCuidapet = document.getElementById('capa-cuidapet');
  const capaColab = document.getElementById('capa-colab');

  // CUIDA PET -----------------------------------
  if (capaCuidapet) {
    if (window.innerWidth <= 768) {
      capaCuidapet.src = 'Image0005.png'; // mobile
    } else {
      capaCuidapet.src = 'cuidapet.png'; // desktop
    }
  }

  // COLAB ON ------------------------------------
  if (capaColab) {
    if (window.innerWidth <= 768) {
      capaColab.src = '0002.png'; // coloque a versão mobile
    } else {
      capaColab.src = '0001.png'; // versão desktop
    }
  }
}

window.addEventListener('load', trocarImagemCapa);
window.addEventListener('resize', trocarImagemCapa);
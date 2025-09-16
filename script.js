// Smooth Scrolling para os links de navegação
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth",
    });
  });
});

// Copiar e-mail no rodapé
const emailLink = document.getElementById("copy-email");
const email = "tarsopauloneto@gmail.com";

emailLink.addEventListener("click", (e) => {
  e.preventDefault(); // impede qualquer ação padrão do link
  navigator.clipboard
    .writeText(email)
    .then(() => {
      alert("E-mail copiado para a área de transferência!");
    })
    .catch(() => {
      alert("Erro ao copiar o e-mail.");
    });
});

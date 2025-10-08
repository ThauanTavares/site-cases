function comprarPeloWhatsApp(produto, resultadoId) {
  const resultado = document.getElementById(resultadoId);
  const frete = resultado.innerText;

  if (!frete) {
    alert("Por favor, calcule o frete antes de comprar.");
    return;
  }

  const numeroVendedor = "5541996493950"; // Substitua pelo número do vendedor
  const mensagem = `Olá! Tenho interesse no ${produto}. O frete é: ${frete}. Gostaria de finalizar a compra.`;
  const linkWhatsApp = `https://api.whatsapp.com/send?phone=${numeroVendedor}&text=${encodeURIComponent(mensagem)}`;

  window.open(linkWhatsApp, "_blank");
}

function comprarPeloSite() {
  alert("A funcionalidade de compra pelo site estará disponível em breve.");
}

function calcularFrete(cepId, resultadoId) { 
  const cepInput = document.getElementById(cepId);
  const resultado = document.getElementById(resultadoId);

  const cep = cepInput.value.trim();

  if (cep.length < 8) {
    resultado.innerText = "Por favor, insira um CEP válido.";
    return;
  }

  const valor = (Math.random() * 25 + 15).toFixed(2).replace('.', ','); 
  const dias = Math.floor(Math.random() * 5) + 2;
  resultado.innerText = `Frete estimado: R$ ${valor} — entrega em até ${dias} dias úteis.`;
}

function enviarMensagem(e) {
  e.preventDefault();
  alert("Mensagem enviada com sucesso!");
  e.target.reset();
}

function changeImage(imageSrc) {
  const mainImage = document.getElementById('main-image');
  mainImage.src = imageSrc;
}
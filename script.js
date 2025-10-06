function comprar(produto) {
    alert(`Você escolheu o ${produto}. Em breve o link de compra estará disponível.`);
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
function iniciarJornada() {
    let nome = prompt("Cavaleiro, qual é o seu nome?");
    if (!nome) return; 
    
    let cosmoInicial = +prompt("Digite o seu Cosmo Inicial (Ex: 2000):");
    
    let cosmoAtual = cosmoInicial;
    let statusVida = "Vivo";
    let danoDasCasas = 3000; 
    
    alert(`Atenção, ${nome}! Atravessar as 12 Casas causará ${danoDasCasas} de dano ao seu cosmo.`);

    let sacrificar = confirm("A batalha será terrível! Deseja sacrificar um sentido para despertar o 7º Sentido?");
    
    if (sacrificar) {
        cosmoAtual *= 2; 
        alert(`Você sacrificou um sentido! Seu cosmo queimou até o limite e aumentou para ${cosmoAtual}.`);
    }

    cosmoAtual -= danoDasCasas;

    if (cosmoAtual <= 0) {
        statusVida = "Morto";
        cosmoAtual = 0;
    }

    let divResultado = document.getElementById("resultado");

    if (cosmoAtual >= 1000 && statusVida === "Vivo") {
        divResultado.innerHTML = `<p class="sucesso">Parabéns, ${nome}, você salvou Athena com ${cosmoAtual} de cosmo restante!</p>`;
    } else {
        divResultado.innerHTML = `<p class="falha">Infelizmente, ${nome}, seu cosmo final foi de ${cosmoAtual} e você não conseguiu salvar Athena.</p>`;
    }
}
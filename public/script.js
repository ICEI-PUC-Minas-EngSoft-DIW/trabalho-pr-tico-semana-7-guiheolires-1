let nome = prompt("Digite seu nome:");

let renda = Number(prompt("Informe sua renda mensal:"));
while (isNaN(renda) || renda <= 0) {
    renda = Number(prompt("Valor inválido. Informe sua renda mensal (apenas números):"));
}

let qtdDespesas = Number(prompt("Quantas despesas deseja lançar? (Entre 1 e 5)"));
while (isNaN(qtdDespesas)) {
    qtdDespesas = Number(prompt("Por favor, informe um número válido:"));
}

if (qtdDespesas < 1) {
    qtdDespesas = 1;
} else if (qtdDespesas > 5) {
    qtdDespesas = 5;
}

let totalDespesas = 0;

for (let i = 1; i <= qtdDespesas; i++) {
    let valor = Number(prompt("Valor da despesa " + i + ":"));
    
    while (isNaN(valor) || valor < 0) {
        valor = Number(prompt("Valor incorreto. Digite novamente a despesa " + i + ":"));
    }
    totalDespesas += valor;
}

let sobra = renda - totalDespesas;
let statusOrcamento = "";

if (totalDespesas > renda) {
    statusOrcamento = "⚠️ Atenção: você gastou mais do que ganhou.";
} else {
    if (sobra >= (renda * 0.3)) {
        statusOrcamento = "✅ Ótimo: boa margem de sobra.";
    } else {
        statusOrcamento = "🙂 Ok: dá para melhorar a sobra.";
    }
}

let resumo = "--- Resumo do Orçamento ---\n" +
             "Usuário: " + nome + "\n" +
             "Renda: R$ " + renda.toFixed(2) + "\n" +
             "Despesas: R$ " + totalDespesas.toFixed(2) + "\n" +
             "Sobra: R$ " + sobra.toFixed(2) + "\n" +
             "Avaliação: " + statusOrcamento;

alert(resumo);
console.log(resumo);
let nome = prompt("Digite seu nome:");

let renda = Number(prompt("Digite sua renda mensal:"));

while (isNaN(renda) || renda <= 0) {
    renda = Number(prompt("Valor inválido. Digite sua renda mensal novamente:"));
}


let qtdDespesas = Number(prompt("Quantas despesas você quer informar?"));


while (isNaN(qtdDespesas)) {
    qtdDespesas = Number(prompt("Digite um número válido de despesas:"));
}


if (qtdDespesas < 1) {
    qtdDespesas = 1;
} else if (qtdDespesas > 5) {
    qtdDespesas = 5;
}



let totalDespesas = 0;

for (let i = 1; i <= qtdDespesas; i++) {
    let valor = Number(prompt(`Digite o valor da despesa ${i}:`));


    while (isNaN(valor) || valor <= 0) {
        valor = Number(prompt("Valor inválido. Digite novamente:"));
    }

    totalDespesas += valor;
}



let sobra = renda - totalDespesas;




let mensagem = "";

if (totalDespesas > renda) {
    mensagem = "⚠️ Atenção: você gastou mais do que ganhou.";
} else {
    let percentualSobra = sobra / renda;

    if (percentualSobra >= 0.3) {
        mensagem = "✅ Ótimo: boa margem de sobra.";
    } else {
        mensagem = "🙂 Ok: dá para melhorar a sobra.";
    }
}




let resultado =
    `Nome: ${nome}\n` +
    `Renda: R$ ${renda.toFixed(2)}\n` +
    `Despesas: R$ ${totalDespesas.toFixed(2)}\n` +
    `Sobra: R$ ${sobra.toFixed(2)}\n\n` +
    mensagem;


alert(resultado);


console.log("===== RESULTADO DO ORÇAMENTO =====");
console.log(`Nome: ${nome}`);
console.log(`Renda: R$ ${renda.toFixed(2)}`);
console.log(`Despesas: R$ ${totalDespesas.toFixed(2)}`);
console.log(`Sobra: R$ ${sobra.toFixed(2)}`);
console.log("Classificação:", mensagem);



async function obterDados() {
    await fetch('https://covid19-brazil-api.now.sh/api/report/v1')
    .then(response => response.json())
    .then(dados => montarTabela(dados.data)) // << pegar só a parte útil
    .catch(e => console.error(e.message))
}

/* Função para montar a tabela com dados API */
function montarTabela(estados) {
    let tabela = document.getElementById('tabela');
    tabela.innerHTML = '';

    let htmlTabela = '';
    let quantidade = estados.length;

    for (let i = 0; i < quantidade; i++) {
        htmlTabela += 
        `<tr>
            <td>${estados[i].uf}</td>
            <td class='apagar'>${estados[i].state}</td>
            <td>${estados[i].cases}</td>
            <td>${estados[i].deaths}</td>
            <td>${estados[i].suspects}</td>
            <td>${estados[i].refuses}</td>
        </tr>`;
    }

    tabela.innerHTML = htmlTabela;
}

obterDados();
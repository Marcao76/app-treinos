        // Seleciona os elementos da página
const formTreino = document.querySelector("#formTreino");
const dataTreino = document.querySelector("#dataTreino");
const opcoesMusculos = [...document.querySelectorAll('input[name="musculos"]')];
const quantidadeSeries = document.querySelector("#quantidadeSeries");
const quantidadeRepeticoes = document.querySelector("#quantidadeRepeticoes");
const quantidadePeso = document.querySelector("#quantidadePeso");

const mensagem = document.querySelector("#mensagem");
const listaTreinos = document.querySelector("#listaTreinos");

const dataConsulta = document.querySelector("#dataConsulta");
const botaoConsultar = document.querySelector("#botaoConsultar");
const botaoOntem = document.querySelector("#botaoOntem");
const botaoLimpar = document.querySelector("#botaoLimpar");

const resultadoConsulta = document.querySelector("#resultadoConsulta");

// Nome usado para salvar os dados no localStorage
const CHAVE_TREINOS = "meusTreinosAcademia";

/*
    Retorna uma data no formato AAAA-MM-DD.

    Exemplo:
    2026-07-21
*/
function obterDataLocal(data = new Date()) {
    const ano = data.getFullYear();

    const mes = String(data.getMonth() + 1).padStart(2, "0");
    const dia = String(data.getDate()).padStart(2, "0");

    return `${ano}-${mes}-${dia}`;
}

/*
    Busca os treinos armazenados no navegador.

    Se ainda não houver nenhum treino, retorna um array vazio.
*/
function buscarTreinos() {
    const dadosSalvos = localStorage.getItem(CHAVE_TREINOS);

    if (!dadosSalvos) {
        return [];
    }

    try {
        return JSON.parse(dadosSalvos);
    } catch (erro) {
        console.error("Erro ao ler os treinos:", erro);
        return [];
    }
}

/*
    Salva o array de treinos no localStorage.
*/
function salvarTreinos(treinos) {
    localStorage.setItem(CHAVE_TREINOS, JSON.stringify(treinos));
}

/*
    Converte uma data AAAA-MM-DD para DD/MM/AAAA.
*/
function formatarData(data) {
    if (!data) {
        return "";
    }

    const partes = data.split("-");

    const ano = partes[0];
    const mes = partes[1];
    const dia = partes[2];

    return `${dia}/${mes}/${ano}`;
}

/*
    Cria o HTML de um treino.

    O segundo parâmetro informa se o botão excluir deve aparecer.
*/
function criarHtmlTreino(treino, mostrarBotaoExcluir = true) {
    const musculos = treino.musculos || (treino.musculo ? [treino.musculo] : []);
    const tituloMusculos = musculos.length ? musculos.join(" e ") : "Músculo não informado";

    return `
        <article class="item-treino">
            <h3>${escaparHtml(tituloMusculos)}</h3>

            <p>
                <strong>Data:</strong>
                ${formatarData(treino.data)}
            </p>

            <p>
                <strong>Quantidade de séries:</strong>
                ${treino.quantidadeSeries ?? "Não informada"}
            </p>

            <p>
                <strong>Quantidade de repetições:</strong>
                ${treino.quantidadeRepeticoes ?? "Não informada"}
            </p>

            <p>
                <strong>Quantidade de peso:</strong>
                ${treino.quantidadePeso != null ? `${treino.quantidadePeso} kg` : "Não informada"}
            </p>

            ${
                mostrarBotaoExcluir
                    ? `
                        <div class="acoes-treino">
                            <button
                                type="button"
                                class="botao botao-excluir"
                                data-id="${treino.id}"
                            >
                                Excluir
                            </button>
                        </div>
                    `
                    : ""
            }
        </article>
    `;
}

/*
    Protege o conteúdo informado pelo usuário.

    Isso impede que códigos HTML digitados nas observações
    sejam executados na página.
*/
function escaparHtml(texto) {
    const elemento = document.createElement("div");

    elemento.textContent = texto;

    return elemento.innerHTML;
}

/*
    Mostra todos os treinos no histórico.
*/
function exibirHistorico() {
    const treinos = buscarTreinos();

    if (treinos.length === 0) {
        listaTreinos.innerHTML = `
            <p class="sem-registros">
                Nenhum treino foi registrado.
            </p>
        `;

        return;
    }

    /*
        Organiza os registros da data mais recente
        para a data mais antiga.
    */
    const treinosOrdenados = [...treinos].sort((treinoA, treinoB) => {
        if (treinoA.data === treinoB.data) {
            return treinoB.id - treinoA.id;
        }

        return treinoB.data.localeCompare(treinoA.data);
    });

    listaTreinos.innerHTML = treinosOrdenados
        .map((treino) => criarHtmlTreino(treino))
        .join("");
}

/*
    Exibe uma mensagem temporária.
*/
function mostrarMensagem(texto, tipo) {
    mensagem.textContent = texto;

    mensagem.className = "mensagem";

    if (tipo === "sucesso") {
        mensagem.classList.add("mensagem-sucesso");
    } else {
        mensagem.classList.add("mensagem-erro");
    }

    setTimeout(() => {
        mensagem.textContent = "";
        mensagem.className = "mensagem";
    }, 3000);
}

/*
    Registra um novo treino.
*/
formTreino.addEventListener("submit", function (evento) {
    // Impede o recarregamento da página
    evento.preventDefault();

    const dataSelecionada = dataTreino.value;
    const musculosSelecionados = opcoesMusculos
        .filter((opcao) => opcao.checked)
        .map((opcao) => opcao.value);
    const series = Number(quantidadeSeries.value);
    const repeticoes = Number(quantidadeRepeticoes.value);
    const peso = Number(quantidadePeso.value);

    if (!dataSelecionada || musculosSelecionados.length === 0) {
        mostrarMensagem(
            "Preencha a data e marque pelo menos um músculo.",
            "erro"
        );

        return;
    }

    if (musculosSelecionados.length > 2) {
        mostrarMensagem("Não é possível marcar mais de 2 treinos", "erro");
        return;
    }

    if (series < 1 || series > 6 || repeticoes < 1 || repeticoes > 20) {
        mostrarMensagem("Informe de 1 a 6 séries e de 1 a 20 repetições.", "erro");
        return;
    }

    if (quantidadePeso.value === "" || peso < 0) {
        mostrarMensagem("Informe uma quantidade de peso válida.", "erro");
        return;
    }

    const novoTreino = {
        // Date.now() gera um identificador numérico único
        id: Date.now(),

        data: dataSelecionada,
        musculos: musculosSelecionados,
        quantidadeSeries: series,
        quantidadeRepeticoes: repeticoes,
        quantidadePeso: peso
    };

    const treinos = buscarTreinos();

    treinos.push(novoTreino);

    salvarTreinos(treinos);

    mostrarMensagem("Treino registrado com sucesso!", "sucesso");

    // Limpa os campos, mantendo a data atual
    formTreino.reset();
    dataTreino.value = obterDataLocal();

    exibirHistorico();
});

opcoesMusculos.forEach((opcao) => {
    opcao.addEventListener("change", function () {
        const selecionadas = opcoesMusculos.filter((item) => item.checked);

        if (opcao.checked && selecionadas.length > 2) {
            opcao.checked = false;
            mostrarMensagem("Não é possível marcar mais de 2 treinos", "erro");
            return;
        }

        opcoesMusculos.forEach((item) => {
            item.disabled = false;
        });
    });
});

/*
    Consulta os treinos de uma data específica.
*/
function consultarTreinos(dataSelecionada) {
    if (!dataSelecionada) {
        resultadoConsulta.innerHTML = `
            <p class="sem-registros">
                Escolha uma data para consultar.
            </p>
        `;

        return;
    }

    const treinos = buscarTreinos();

    const treinosEncontrados = treinos.filter((treino) => {
        return treino.data === dataSelecionada;
    });

    if (treinosEncontrados.length === 0) {
        resultadoConsulta.innerHTML = `
            <p class="sem-registros">
                Nenhum treino encontrado em
                ${formatarData(dataSelecionada)}.
            </p>
        `;

        return;
    }

    resultadoConsulta.innerHTML = `
        <h3>
            Treinos de ${formatarData(dataSelecionada)}
        </h3>

        <br>

        ${treinosEncontrados
            .map((treino) => criarHtmlTreino(treino, false))
            .join("")}
    `;
}

/*
    Botão para consultar a data escolhida.
*/
botaoConsultar.addEventListener("click", function () {
    consultarTreinos(dataConsulta.value);
});

/*
    Mostra automaticamente o treino do dia anterior.
*/
botaoOntem.addEventListener("click", function () {
    const ontem = new Date();

    ontem.setDate(ontem.getDate() - 1);

    const dataDeOntem = obterDataLocal(ontem);

    dataConsulta.value = dataDeOntem;

    consultarTreinos(dataDeOntem);
});

/*
    Exclui um treino do histórico.

    A técnica abaixo é chamada de delegação de eventos.
*/
listaTreinos.addEventListener("click", function (evento) {
    const botaoClicado = evento.target.closest(".botao-excluir");

    if (!botaoClicado) {
        return;
    }

    const idTreino = Number(botaoClicado.dataset.id);

    const confirmacao = confirm(
        "Tem certeza de que deseja excluir este treino?"
    );

    if (!confirmacao) {
        return;
    }

    const treinos = buscarTreinos();

    const treinosAtualizados = treinos.filter((treino) => {
        return treino.id !== idTreino;
    });

    salvarTreinos(treinosAtualizados);

    exibirHistorico();

    resultadoConsulta.innerHTML = "";

    mostrarMensagem("Treino excluído.", "sucesso");
});

/*
    Apaga todo o histórico.
*/
botaoLimpar.addEventListener("click", function () {
    const treinos = buscarTreinos();

    if (treinos.length === 0) {
        alert("Não existem treinos para excluir.");
        return;
    }

    const confirmacao = confirm(
        "Isso apagará todos os treinos. Deseja continuar?"
    );

    if (!confirmacao) {
        return;
    }

    localStorage.removeItem(CHAVE_TREINOS);

    resultadoConsulta.innerHTML = "";

    exibirHistorico();

    mostrarMensagem(
        "Todo o histórico foi apagado.",
        "sucesso"
    );
});

/*
    Configura a página quando o aplicativo é aberto.
*/
function iniciarAplicativo() {
    const hoje = obterDataLocal();

    dataTreino.value = hoje;
    dataConsulta.value = hoje;

    exibirHistorico();
}

iniciarAplicativo();

function exportarTreinos() {
    const treinos = buscarTreinos();

    if (treinos.length === 0) {
        alert("Não existem treinos para exportar.");
        return;
    }

    const conteudo = JSON.stringify(treinos, null, 2);

    const arquivo = new Blob(
        [conteudo],
        { type: "application/json" }
    );

    const enderecoArquivo = URL.createObjectURL(arquivo);

    const link = document.createElement("a");

    link.href = enderecoArquivo;
    link.download = "treinos.json";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(enderecoArquivo);
}
const botaoExportar = document.querySelector("#botaoExportar");

botaoExportar.addEventListener("click", exportarTreinos);

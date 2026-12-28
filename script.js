        // Seleciona os elementos da página
const formTreino = document.querySelector("#formTreino");
const dataTreino = document.querySelector("#dataTreino");
const opcoesMusculos = [...document.querySelectorAll('input[name="musculos"]')];
const opcaoPeito = document.querySelector("#opcaoPeito");
const painelOpcoesPeito = document.querySelector("#opcoesPeito");
const opcoesExerciciosPeito = [...document.querySelectorAll('input[name="exerciciosPeito"]')];
const botaoOkPeito = document.querySelector("#botaoOkPeito");
const rotulosOpcoesPeito = [...document.querySelectorAll(".opcao-peito")];
const detalhesExercicioPeito = document.querySelector("#detalhesExercicioPeito");
const botaoOkExercicioPeito = document.querySelector("#botaoOkExercicioPeito");
const opcaoCostas = document.querySelector("#opcaoCostas");
const painelOpcoesCostas = document.querySelector("#opcoesCostas");
const opcoesExerciciosCostas = [...document.querySelectorAll('input[name="exerciciosCostas"]')];
const botaoOkCostas = document.querySelector("#botaoOkCostas");
const rotulosOpcoesCostas = [...document.querySelectorAll(".opcao-costas")];
const detalhesCostas = document.querySelector("#detalhesCostas");
const quantidadeSeriesCostas = document.querySelector("#quantidadeSeriesCostas");
const quantidadeRepeticoesCostas = document.querySelector("#quantidadeRepeticoesCostas");
const quantidadePesoCostas = document.querySelector("#quantidadePesoCostas");
const opcaoOmbros = document.querySelector("#opcaoOmbros");
const painelOpcoesOmbros = document.querySelector("#opcoesOmbros");
const opcoesExerciciosOmbros = [...document.querySelectorAll('input[name="exerciciosOmbros"]')];
const botaoOkOmbros = document.querySelector("#botaoOkOmbros");
const rotulosOpcoesOmbros = [...document.querySelectorAll(".opcao-ombros")];
const detalhesOmbros = document.querySelector("#detalhesOmbros");
const quantidadeSeriesOmbros = document.querySelector("#quantidadeSeriesOmbros");
const quantidadeRepeticoesOmbros = document.querySelector("#quantidadeRepeticoesOmbros");
const quantidadePesoOmbros = document.querySelector("#quantidadePesoOmbros");
const opcaoBiceps = document.querySelector("#opcaoBiceps");
const painelOpcoesBiceps = document.querySelector("#opcoesBiceps");
const opcoesExerciciosBiceps = [...document.querySelectorAll('input[name="exerciciosBiceps"]')];
const botaoOkBiceps = document.querySelector("#botaoOkBiceps");
const rotulosOpcoesBiceps = [...document.querySelectorAll(".opcao-biceps")];
const detalhesBiceps = document.querySelector("#detalhesBiceps");
const quantidadeSeriesBiceps = document.querySelector("#quantidadeSeriesBiceps");
const quantidadeRepeticoesBiceps = document.querySelector("#quantidadeRepeticoesBiceps");
const quantidadePesoBiceps = document.querySelector("#quantidadePesoBiceps");
const opcaoTriceps = document.querySelector("#opcaoTriceps");
const painelOpcoesTriceps = document.querySelector("#opcoesTriceps");
const opcoesExerciciosTriceps = [...document.querySelectorAll('input[name="exerciciosTriceps"]')];
const botaoOkTriceps = document.querySelector("#botaoOkTriceps");
const rotulosOpcoesTriceps = [...document.querySelectorAll(".opcao-triceps")];
const detalhesTriceps = document.querySelector("#detalhesTriceps");
const quantidadeSeriesTriceps = document.querySelector("#quantidadeSeriesTriceps");
const quantidadeRepeticoesTriceps = document.querySelector("#quantidadeRepeticoesTriceps");
const quantidadePesoTriceps = document.querySelector("#quantidadePesoTriceps");
const opcaoPernas = document.querySelector("#opcaoPernas");
const painelOpcoesPernas = document.querySelector("#opcoesPernas");
const opcoesExerciciosPernas = [...document.querySelectorAll('input[name="exerciciosPernas"]')];
const botaoOkPernas = document.querySelector("#botaoOkPernas");
const rotulosOpcoesPernas = [...document.querySelectorAll(".opcao-pernas")];
const detalhesPernas = document.querySelector("#detalhesPernas");
const quantidadeSeriesPernas = document.querySelector("#quantidadeSeriesPernas");
const quantidadeRepeticoesPernas = document.querySelector("#quantidadeRepeticoesPernas");
const quantidadePesoPernas = document.querySelector("#quantidadePesoPernas");
const opcaoAbdomen = document.querySelector("#opcaoAbdomen");
const painelOpcoesAbdomen = document.querySelector("#opcoesAbdomen");
const opcoesExerciciosAbdomen = [...document.querySelectorAll('input[name="exerciciosAbdomen"]')];
const botaoOkAbdomen = document.querySelector("#botaoOkAbdomen");
const rotulosOpcoesAbdomen = [...document.querySelectorAll(".opcao-abdomen")];
const detalhesAbdomen = document.querySelector("#detalhesAbdomen");
const quantidadeSeriesAbdomen = document.querySelector("#quantidadeSeriesAbdomen");
const quantidadeRepeticoesAbdomen = document.querySelector("#quantidadeRepeticoesAbdomen");
const quantidadePesoAbdomen = document.querySelector("#quantidadePesoAbdomen");
const opcaoCardio = document.querySelector("#opcaoCardio");
const painelOpcoesCardio = document.querySelector("#opcoesCardio");
const opcoesExerciciosCardio = [...document.querySelectorAll('input[name="exerciciosCardio"]')];
const botaoOkCardio = document.querySelector("#botaoOkCardio");
const rotulosOpcoesCardio = [...document.querySelectorAll(".opcao-cardio")];
const detalhesCardio = document.querySelector("#detalhesCardio");
const tempoTreinoCardio = document.querySelector("#tempoTreinoCardio");
const distanciaPercorridaCardio = document.querySelector("#distanciaPercorridaCardio");
const quantidadeSeries = document.querySelector("#quantidadeSeries");
const quantidadeRepeticoes = document.querySelector("#quantidadeRepeticoes");
const quantidadePeso = document.querySelector("#quantidadePeso");

const mensagem = document.querySelector("#mensagem");
const listaTreinos = document.querySelector("#listaTreinos");

const dataConsulta = document.querySelector("#dataConsulta");
const botaoConsultar = document.querySelector("#botaoConsultar");
const botaoOntem = document.querySelector("#botaoOntem");
const botaoExibirTreinos = document.querySelector("#botaoExibirTreinos");
const botaoOcultarTreinos = document.querySelector("#botaoOcultarTreinos");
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
    const exerciciosPeito = treino.exerciciosPeito || [];
    const exerciciosCostas = treino.exerciciosCostas || [];
    const exerciciosOmbros = treino.exerciciosOmbros || [];
    const exerciciosBiceps = treino.exerciciosBiceps || [];
    const exerciciosTriceps = treino.exerciciosTriceps || [];
    const exerciciosPernas = treino.exerciciosPernas || [];
    const exerciciosAbdomen = treino.exerciciosAbdomen || [];
    const exerciciosCardio = treino.exerciciosCardio || [];
    const tempoCardio = treino.tempoTreinoCardio || "";
    const distanciaSalva = String(treino.distanciaPercorridaCardio || "");
    // Registros antigos guardavam a distância como horário (ex.: "00:05"), sem unidade
    const distanciaCardio = distanciaSalva && !distanciaSalva.includes(":")
        ? `${distanciaSalva} km`
        : distanciaSalva;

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
                exerciciosPeito.length
                    ? `<p><strong>Exercícios de peito:</strong> ${escaparHtml(exerciciosPeito.join(", "))}</p>`
                    : ""
            }

            ${
                exerciciosCostas.length
                    ? `<p><strong>Exercícios de costas:</strong> ${escaparHtml(exerciciosCostas.join(", "))}</p>`
                    : ""
            }

            ${
                exerciciosOmbros.length
                    ? `<p><strong>Exercícios de ombros:</strong> ${escaparHtml(exerciciosOmbros.join(", "))}</p>`
                    : ""
            }

            ${
                exerciciosBiceps.length
                    ? `<p><strong>Exercícios de bíceps:</strong> ${escaparHtml(exerciciosBiceps.join(", "))}</p>`
                    : ""
            }

            ${
                exerciciosTriceps.length
                    ? `<p><strong>Exercícios de tríceps:</strong> ${escaparHtml(exerciciosTriceps.join(", "))}</p>`
                    : ""
            }

            ${
                exerciciosPernas.length
                    ? `<p><strong>Exercícios de pernas:</strong> ${escaparHtml(exerciciosPernas.join(", "))}</p>`
                    : ""
            }

            ${
                exerciciosAbdomen.length
                    ? `<p><strong>Exercícios de abdômen:</strong> ${escaparHtml(exerciciosAbdomen.join(", "))}</p>`
                    : ""
            }

            ${
                exerciciosCardio.length
                    ? `<p><strong>Exercícios de cardio:</strong> ${escaparHtml(exerciciosCardio.join(", "))}</p>`
                    : ""
            }

            ${
                tempoCardio
                    ? `<p><strong>Tempo de treino:</strong> ${escaparHtml(tempoCardio)}</p>`
                    : ""
            }

            ${
                distanciaCardio
                    ? `<p><strong>Distância percorrida:</strong> ${escaparHtml(distanciaCardio)}</p>`
                    : ""
            }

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
    const exerciciosPeitoSelecionados = opcoesExerciciosPeito
        .filter((opcao) => opcao.checked)
        .map((opcao) => opcao.value);
    const exerciciosCostasSelecionados = opcoesExerciciosCostas
        .filter((opcao) => opcao.checked)
        .map((opcao) => opcao.value);
    const exerciciosOmbrosSelecionados = opcoesExerciciosOmbros
        .filter((opcao) => opcao.checked)
        .map((opcao) => opcao.value);
    const exerciciosBicepsSelecionados = opcoesExerciciosBiceps
        .filter((opcao) => opcao.checked)
        .map((opcao) => opcao.value);
    const exerciciosTricepsSelecionados = opcoesExerciciosTriceps
        .filter((opcao) => opcao.checked)
        .map((opcao) => opcao.value);
    const exerciciosPernasSelecionados = opcoesExerciciosPernas
        .filter((opcao) => opcao.checked)
        .map((opcao) => opcao.value);
    const exerciciosAbdomenSelecionados = opcoesExerciciosAbdomen
        .filter((opcao) => opcao.checked)
        .map((opcao) => opcao.value);
    const exerciciosCardioSelecionados = opcoesExerciciosCardio
        .filter((opcao) => opcao.checked)
        .map((opcao) => opcao.value);
    const series = Number(quantidadeSeries.value);
    const repeticoes = Number(quantidadeRepeticoes.value);
    const peso = Number(quantidadePeso.value);
    const possuiTreinoMusculacao = musculosSelecionados.some((musculo) => {
        return musculo !== "Cardio";
    });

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

    if (possuiTreinoMusculacao && (series < 1 || series > 6 || repeticoes < 1 || repeticoes > 20)) {
        mostrarMensagem("Informe de 1 a 6 séries e de 1 a 20 repetições.", "erro");
        return;
    }

    if (possuiTreinoMusculacao && (quantidadePeso.value === "" || peso < 0)) {
        mostrarMensagem("Informe uma quantidade de peso válida.", "erro");
        return;
    }

    if (
        exerciciosCardioSelecionados.length > 0 &&
        (!tempoTreinoCardio.value || !distanciaPercorridaCardio.value)
    ) {
        mostrarMensagem(
            "Informe o tempo de treino e a distância percorrida.",
            "erro"
        );
        return;
    }

    const novoTreino = {
        // Date.now() gera um identificador numérico único
        id: Date.now(),

        data: dataSelecionada,
        musculos: musculosSelecionados,
        exerciciosPeito: musculosSelecionados.includes("Peito")
            ? exerciciosPeitoSelecionados
            : [],
        exerciciosCostas: musculosSelecionados.includes("Costas")
            ? exerciciosCostasSelecionados
            : [],
        exerciciosOmbros: musculosSelecionados.includes("Ombros")
            ? exerciciosOmbrosSelecionados
            : [],
        exerciciosBiceps: musculosSelecionados.includes("Bíceps")
            ? exerciciosBicepsSelecionados
            : [],
        exerciciosTriceps: musculosSelecionados.includes("Tríceps")
            ? exerciciosTricepsSelecionados
            : [],
        exerciciosPernas: musculosSelecionados.includes("Pernas")
            ? exerciciosPernasSelecionados
            : [],
        exerciciosAbdomen: musculosSelecionados.includes("Abdômen")
            ? exerciciosAbdomenSelecionados
            : [],
        exerciciosCardio: musculosSelecionados.includes("Cardio")
            ? exerciciosCardioSelecionados
            : [],
        quantidadeSeries: possuiTreinoMusculacao ? series : null,
        quantidadeRepeticoes: possuiTreinoMusculacao ? repeticoes : null,
        quantidadePeso: possuiTreinoMusculacao ? peso : null,
        tempoTreinoCardio: musculosSelecionados.includes("Cardio")
            ? tempoTreinoCardio.value
            : "",
        distanciaPercorridaCardio: musculosSelecionados.includes("Cardio")
            ? distanciaPercorridaCardio.value
            : ""
    };

    const treinos = buscarTreinos();

    treinos.push(novoTreino);

    salvarTreinos(treinos);

    mostrarMensagem("Treino registrado com sucesso!", "sucesso");

    // Limpa os campos, mantendo a data atual
    formTreino.reset();
    dataTreino.value = obterDataLocal();
    painelOpcoesPeito.hidden = true;
    painelOpcoesCostas.hidden = true;
    painelOpcoesOmbros.hidden = true;
    painelOpcoesBiceps.hidden = true;
    painelOpcoesTriceps.hidden = true;
    painelOpcoesPernas.hidden = true;
    painelOpcoesAbdomen.hidden = true;
    painelOpcoesCardio.hidden = true;
    alternarDetalhesExercicioPeito(false);
    alternarDetalhesCostas(false);
    alternarDetalhesOmbros(false);
    alternarDetalhesBiceps(false);
    alternarDetalhesTriceps(false);
    alternarDetalhesPernas(false);
    alternarDetalhesAbdomen(false);
    alternarDetalhesCardio(false);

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

opcaoPeito.addEventListener("change", function () {
    painelOpcoesPeito.hidden = !opcaoPeito.checked;

    if (!opcaoPeito.checked) {
        opcoesExerciciosPeito.forEach((exercicio) => {
            exercicio.checked = false;
        });

        alternarDetalhesExercicioPeito(false);
    }
});

botaoOkPeito.addEventListener("click", function () {
    painelOpcoesPeito.hidden = true;
});

function alternarDetalhesExercicioPeito(mostrar, exercicioAtivo = null) {
    detalhesExercicioPeito.hidden = !mostrar;
    botaoOkPeito.hidden = mostrar;

    rotulosOpcoesPeito.forEach((rotulo) => {
        const opcao = rotulo.querySelector('input[name="exerciciosPeito"]');
        rotulo.hidden = mostrar && opcao !== exercicioAtivo;
    });
}

opcoesExerciciosPeito.forEach((exercicio) => {
    exercicio.addEventListener("change", function () {
        alternarDetalhesExercicioPeito(exercicio.checked, exercicio);

        if (exercicio.checked) {
            quantidadeSeries.focus();
        }
    });
});

botaoOkExercicioPeito.addEventListener("click", function () {
    const camposPreenchidos = [
        quantidadeSeries,
        quantidadeRepeticoes,
        quantidadePeso
    ].every((campo) => campo.reportValidity());

    if (!camposPreenchidos) {
        return;
    }

    alternarDetalhesExercicioPeito(false);
});

opcaoCostas.addEventListener("change", function () {
    painelOpcoesCostas.hidden = !opcaoCostas.checked;

    if (!opcaoCostas.checked) {
        opcoesExerciciosCostas.forEach((exercicio) => {
            exercicio.checked = false;
        });

        [
            quantidadeSeriesCostas,
            quantidadeRepeticoesCostas,
            quantidadePesoCostas
        ].forEach((campo) => {
            campo.required = false;
        });

        alternarDetalhesCostas(false);
    }
});

opcoesExerciciosCostas.forEach((exercicio) => {
    exercicio.addEventListener("change", function () {
        alternarDetalhesCostas(exercicio.checked, exercicio);

        if (exercicio.checked) {
            quantidadeSeriesCostas.focus();
        }
    });
});

botaoOkCostas.addEventListener("click", function () {
    if (!detalhesCostas.hidden) {
        const camposCostas = [
            quantidadeSeriesCostas,
            quantidadeRepeticoesCostas,
            quantidadePesoCostas
        ];

        camposCostas.forEach((campo) => {
            campo.required = true;
        });

        const camposPreenchidos = camposCostas.every((campo) => {
            return campo.reportValidity();
        });

        if (!camposPreenchidos) {
            return;
        }

        quantidadeSeries.value = quantidadeSeriesCostas.value;
        quantidadeRepeticoes.value = quantidadeRepeticoesCostas.value;
        quantidadePeso.value = quantidadePesoCostas.value;
        camposCostas.forEach((campo) => {
            campo.required = false;
        });
        alternarDetalhesCostas(false);
        return;
    }

    painelOpcoesCostas.hidden = true;
});

function alternarDetalhesCostas(mostrar, exercicioAtivo = null) {
    detalhesCostas.hidden = !mostrar;

    rotulosOpcoesCostas.forEach((rotulo) => {
        const opcao = rotulo.querySelector('input[name="exerciciosCostas"]');
        rotulo.hidden = mostrar && opcao !== exercicioAtivo;
    });
}

opcaoOmbros.addEventListener("change", function () {
    painelOpcoesOmbros.hidden = !opcaoOmbros.checked;

    if (!opcaoOmbros.checked) {
        opcoesExerciciosOmbros.forEach((exercicio) => {
            exercicio.checked = false;
        });

        [
            quantidadeSeriesOmbros,
            quantidadeRepeticoesOmbros,
            quantidadePesoOmbros
        ].forEach((campo) => {
            campo.required = false;
        });

        alternarDetalhesOmbros(false);
    }
});

opcoesExerciciosOmbros.forEach((exercicio) => {
    exercicio.addEventListener("change", function () {
        alternarDetalhesOmbros(exercicio.checked, exercicio);

        if (exercicio.checked) {
            quantidadeSeriesOmbros.focus();
        }
    });
});

botaoOkOmbros.addEventListener("click", function () {
    if (!detalhesOmbros.hidden) {
        const camposOmbros = [
            quantidadeSeriesOmbros,
            quantidadeRepeticoesOmbros,
            quantidadePesoOmbros
        ];

        camposOmbros.forEach((campo) => {
            campo.required = true;
        });

        const camposPreenchidos = camposOmbros.every((campo) => {
            return campo.reportValidity();
        });

        if (!camposPreenchidos) {
            return;
        }

        quantidadeSeries.value = quantidadeSeriesOmbros.value;
        quantidadeRepeticoes.value = quantidadeRepeticoesOmbros.value;
        quantidadePeso.value = quantidadePesoOmbros.value;
        camposOmbros.forEach((campo) => {
            campo.required = false;
        });
        alternarDetalhesOmbros(false);
        return;
    }

    painelOpcoesOmbros.hidden = true;
});

function alternarDetalhesOmbros(mostrar, exercicioAtivo = null) {
    detalhesOmbros.hidden = !mostrar;

    rotulosOpcoesOmbros.forEach((rotulo) => {
        const opcao = rotulo.querySelector('input[name="exerciciosOmbros"]');
        rotulo.hidden = mostrar && opcao !== exercicioAtivo;
    });
}

opcaoBiceps.addEventListener("change", function () {
    painelOpcoesBiceps.hidden = !opcaoBiceps.checked;

    if (!opcaoBiceps.checked) {
        opcoesExerciciosBiceps.forEach((exercicio) => {
            exercicio.checked = false;
        });

        [
            quantidadeSeriesBiceps,
            quantidadeRepeticoesBiceps,
            quantidadePesoBiceps
        ].forEach((campo) => {
            campo.required = false;
        });

        alternarDetalhesBiceps(false);
    }
});

opcoesExerciciosBiceps.forEach((exercicio) => {
    exercicio.addEventListener("change", function () {
        alternarDetalhesBiceps(exercicio.checked, exercicio);

        if (exercicio.checked) {
            quantidadeSeriesBiceps.focus();
        }
    });
});

botaoOkBiceps.addEventListener("click", function () {
    if (!detalhesBiceps.hidden) {
        const camposBiceps = [
            quantidadeSeriesBiceps,
            quantidadeRepeticoesBiceps,
            quantidadePesoBiceps
        ];

        camposBiceps.forEach((campo) => {
            campo.required = true;
        });

        const camposPreenchidos = camposBiceps.every((campo) => {
            return campo.reportValidity();
        });

        if (!camposPreenchidos) {
            return;
        }

        quantidadeSeries.value = quantidadeSeriesBiceps.value;
        quantidadeRepeticoes.value = quantidadeRepeticoesBiceps.value;
        quantidadePeso.value = quantidadePesoBiceps.value;
        camposBiceps.forEach((campo) => {
            campo.required = false;
        });
        alternarDetalhesBiceps(false);
        return;
    }

    painelOpcoesBiceps.hidden = true;
});

function alternarDetalhesBiceps(mostrar, exercicioAtivo = null) {
    detalhesBiceps.hidden = !mostrar;

    rotulosOpcoesBiceps.forEach((rotulo) => {
        const opcao = rotulo.querySelector('input[name="exerciciosBiceps"]');
        rotulo.hidden = mostrar && opcao !== exercicioAtivo;
    });
}

opcaoTriceps.addEventListener("change", function () {
    painelOpcoesTriceps.hidden = !opcaoTriceps.checked;

    if (!opcaoTriceps.checked) {
        opcoesExerciciosTriceps.forEach((exercicio) => {
            exercicio.checked = false;
        });

        [
            quantidadeSeriesTriceps,
            quantidadeRepeticoesTriceps,
            quantidadePesoTriceps
        ].forEach((campo) => {
            campo.required = false;
        });

        alternarDetalhesTriceps(false);
    }
});

opcoesExerciciosTriceps.forEach((exercicio) => {
    exercicio.addEventListener("change", function () {
        alternarDetalhesTriceps(exercicio.checked, exercicio);

        if (exercicio.checked) {
            quantidadeSeriesTriceps.focus();
        }
    });
});

botaoOkTriceps.addEventListener("click", function () {
    if (!detalhesTriceps.hidden) {
        const camposTriceps = [
            quantidadeSeriesTriceps,
            quantidadeRepeticoesTriceps,
            quantidadePesoTriceps
        ];

        camposTriceps.forEach((campo) => {
            campo.required = true;
        });

        const camposPreenchidos = camposTriceps.every((campo) => {
            return campo.reportValidity();
        });

        if (!camposPreenchidos) {
            return;
        }

        quantidadeSeries.value = quantidadeSeriesTriceps.value;
        quantidadeRepeticoes.value = quantidadeRepeticoesTriceps.value;
        quantidadePeso.value = quantidadePesoTriceps.value;
        camposTriceps.forEach((campo) => {
            campo.required = false;
        });
        alternarDetalhesTriceps(false);
        return;
    }

    painelOpcoesTriceps.hidden = true;
});

function alternarDetalhesTriceps(mostrar, exercicioAtivo = null) {
    detalhesTriceps.hidden = !mostrar;

    rotulosOpcoesTriceps.forEach((rotulo) => {
        const opcao = rotulo.querySelector('input[name="exerciciosTriceps"]');
        rotulo.hidden = mostrar && opcao !== exercicioAtivo;
    });
}

opcaoPernas.addEventListener("change", function () {
    painelOpcoesPernas.hidden = !opcaoPernas.checked;

    if (!opcaoPernas.checked) {
        opcoesExerciciosPernas.forEach((exercicio) => {
            exercicio.checked = false;
        });

        [
            quantidadeSeriesPernas,
            quantidadeRepeticoesPernas,
            quantidadePesoPernas
        ].forEach((campo) => {
            campo.required = false;
        });

        alternarDetalhesPernas(false);
    }
});

opcoesExerciciosPernas.forEach((exercicio) => {
    exercicio.addEventListener("change", function () {
        alternarDetalhesPernas(exercicio.checked, exercicio);

        if (exercicio.checked) {
            quantidadeSeriesPernas.focus();
        }
    });
});

botaoOkPernas.addEventListener("click", function () {
    if (!detalhesPernas.hidden) {
        const camposPernas = [
            quantidadeSeriesPernas,
            quantidadeRepeticoesPernas,
            quantidadePesoPernas
        ];

        camposPernas.forEach((campo) => {
            campo.required = true;
        });

        const camposPreenchidos = camposPernas.every((campo) => {
            return campo.reportValidity();
        });

        if (!camposPreenchidos) {
            return;
        }

        quantidadeSeries.value = quantidadeSeriesPernas.value;
        quantidadeRepeticoes.value = quantidadeRepeticoesPernas.value;
        quantidadePeso.value = quantidadePesoPernas.value;
        camposPernas.forEach((campo) => {
            campo.required = false;
        });
        alternarDetalhesPernas(false);
        return;
    }

    painelOpcoesPernas.hidden = true;
});

function alternarDetalhesPernas(mostrar, exercicioAtivo = null) {
    detalhesPernas.hidden = !mostrar;

    rotulosOpcoesPernas.forEach((rotulo) => {
        const opcao = rotulo.querySelector('input[name="exerciciosPernas"]');
        rotulo.hidden = mostrar && opcao !== exercicioAtivo;
    });
}

opcaoAbdomen.addEventListener("change", function () {
    painelOpcoesAbdomen.hidden = !opcaoAbdomen.checked;

    if (!opcaoAbdomen.checked) {
        opcoesExerciciosAbdomen.forEach((exercicio) => {
            exercicio.checked = false;
        });

        [
            quantidadeSeriesAbdomen,
            quantidadeRepeticoesAbdomen,
            quantidadePesoAbdomen
        ].forEach((campo) => {
            campo.required = false;
        });

        alternarDetalhesAbdomen(false);
    }
});

opcoesExerciciosAbdomen.forEach((exercicio) => {
    exercicio.addEventListener("change", function () {
        alternarDetalhesAbdomen(exercicio.checked, exercicio);

        if (exercicio.checked) {
            quantidadeSeriesAbdomen.focus();
        }
    });
});

botaoOkAbdomen.addEventListener("click", function () {
    if (!detalhesAbdomen.hidden) {
        const camposAbdomen = [
            quantidadeSeriesAbdomen,
            quantidadeRepeticoesAbdomen,
            quantidadePesoAbdomen
        ];

        camposAbdomen.forEach((campo) => {
            campo.required = true;
        });

        const camposPreenchidos = camposAbdomen.every((campo) => {
            return campo.reportValidity();
        });

        if (!camposPreenchidos) {
            return;
        }

        quantidadeSeries.value = quantidadeSeriesAbdomen.value;
        quantidadeRepeticoes.value = quantidadeRepeticoesAbdomen.value;
        quantidadePeso.value = quantidadePesoAbdomen.value;
        camposAbdomen.forEach((campo) => {
            campo.required = false;
        });
        alternarDetalhesAbdomen(false);
        return;
    }

    painelOpcoesAbdomen.hidden = true;
});

function alternarDetalhesAbdomen(mostrar, exercicioAtivo = null) {
    detalhesAbdomen.hidden = !mostrar;

    rotulosOpcoesAbdomen.forEach((rotulo) => {
        const opcao = rotulo.querySelector('input[name="exerciciosAbdomen"]');
        rotulo.hidden = mostrar && opcao !== exercicioAtivo;
    });
}

opcaoCardio.addEventListener("change", function () {
    painelOpcoesCardio.hidden = !opcaoCardio.checked;

    if (!opcaoCardio.checked) {
        opcoesExerciciosCardio.forEach((exercicio) => {
            exercicio.checked = false;
        });

        [tempoTreinoCardio, distanciaPercorridaCardio].forEach((campo) => {
            campo.required = false;
        });

        alternarDetalhesCardio(false);
    }
});

opcoesExerciciosCardio.forEach((exercicio) => {
    exercicio.addEventListener("change", function () {
        alternarDetalhesCardio(exercicio.checked, exercicio);

        if (exercicio.checked) {
            tempoTreinoCardio.focus();
        } else {
            [tempoTreinoCardio, distanciaPercorridaCardio].forEach((campo) => {
                campo.required = false;
            });
        }
    });
});

botaoOkCardio.addEventListener("click", function () {
    if (!detalhesCardio.hidden) {
        const camposCardio = [tempoTreinoCardio, distanciaPercorridaCardio];

        camposCardio.forEach((campo) => {
            campo.required = true;
        });

        const camposPreenchidos = camposCardio.every((campo) => {
            return campo.reportValidity();
        });

        if (!camposPreenchidos) {
            return;
        }

        camposCardio.forEach((campo) => {
            campo.required = false;
        });
        alternarDetalhesCardio(false);
        return;
    }

    painelOpcoesCardio.hidden = true;
});

function alternarDetalhesCardio(mostrar, exercicioAtivo = null) {
    detalhesCardio.hidden = !mostrar;

    rotulosOpcoesCardio.forEach((rotulo) => {
        const opcao = rotulo.querySelector('input[name="exerciciosCardio"]');
        rotulo.hidden = mostrar && opcao !== exercicioAtivo;
    });
}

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
    Exibe e oculta os registros do histórico.
*/
botaoExibirTreinos.addEventListener("click", function () {
    listaTreinos.hidden = false;
    botaoExibirTreinos.hidden = true;
    botaoOcultarTreinos.hidden = false;
});

botaoOcultarTreinos.addEventListener("click", function () {
    listaTreinos.hidden = true;
    botaoOcultarTreinos.hidden = true;
    botaoExibirTreinos.hidden = false;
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
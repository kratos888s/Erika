document.addEventListener('DOMContentLoaded', function() {

    // --- CONFIGURAÇÃO DA DATA DE INÍCIO ---
    // 10 de Maio de 2022 às 00:00:00
    // Lembrete: Mês é base zero (0=Janeiro, 4=Maio)
    const DATA_INICIO_RELACIONAMENTO = new Date(2022, 4, 10, 0, 0, 0); 
    

    // --- ELEMENTOS DA PÁGINA ---
    // const contadorVisitasElemento = document.getElementById('contador-visitas'); // Removido, pois a tela inicial não é mais o foco
    // const botaoClique = document.getElementById('botao-clique'); // Removido, pois a interação não é mais necessária para o cronômetro
    // const telaInicial = document.getElementById('tela-inicial'); // Removido, pois a tela inicial não é mais o foco
    const conteudoPrincipal = document.getElementById('conteudo-principal');
    const cronometroElemento = document.getElementById('cronometro-relacionamento');
    const galeria = document.querySelector('.galeria-scroll');
    let scrollInterval; 

    // --- LÓGICA DO CONTADOR DE VISITAS --- (Removida, pois a tela inicial com o botão de clique não é mais exibida por padrão)
    // let contagemVisitas = parseInt(localStorage.getItem('contagemDeAberturas') || 0);
    // if (contagemVisitas === 0) {
    //     contadorVisitasElemento.textContent = `Ainda não foi aberto!`;
    // } else {
    //     const vezesTexto = contagemVisitas === 1 ? 'vez' : 'vezes';
    //     contadorVisitasElemento.textContent = `Aberto ${contagemVisitas} ${vezesTexto}.`;
    // }


    // --- FUNÇÕES DE SCROLL AUTOMÁTICO (Galeria) ---
    function iniciarScrollAutomatico() {
        // Pausa o scroll se a galeria tiver menos itens do que o espaço disponível (clientWidth)
        if (galeria.scrollWidth <= galeria.clientWidth) {
            return;
        }

        clearInterval(scrollInterval);
        scrollInterval = setInterval(() => {
            const clientWidth = galeria.clientWidth;
            const scrollLeft = galeria.scrollLeft;
            
            // Verifica se está no final (ou perto do final)
            if (scrollLeft + clientWidth >= galeria.scrollWidth - 10) { 
                galeria.scrollTo({ left: 0, behavior: 'smooth' }); // Volta para o início
            } else {
                // Rola o tamanho de 1 elemento (ou um pouco mais)
                galeria.scrollBy({ left: clientWidth, behavior: 'smooth' });
            }
        }, 3000); // Rola a cada 3 segundos
    }

    function pararScrollAutomatico() {
        clearInterval(scrollInterval);
    }

    // --- LÓGICA DO CRONÔMETRO DE RELACIONAMENTO (Corrigido e Funcional) ---
    function atualizarCronometro() {
        const agora = new Date();
        let diferenca = agora.getTime() - DATA_INICIO_RELACIONAMENTO.getTime();

        if (diferenca < 0) {
            cronometroElemento.textContent = "Data de início ainda não chegou!";
            return;
        }

        // Constantes para cálculo de tempo
        const MS_POR_SEGUNDO = 1000;
        const MS_POR_MINUTO = MS_POR_SEGUNDO * 60;
        const MS_POR_HORA = MS_POR_MINUTO * 60;
        const MS_POR_DIA = MS_POR_HORA * 24;

        // --- Cálculo de Anos, Meses e Dias (Baseado em Date Object para precisão) ---
        let anos = agora.getFullYear() - DATA_INICIO_RELACIONAMENTO.getFullYear();
        let meses = agora.getMonth() - DATA_INICIO_RELACIONAMENTO.getMonth();
        let dias = agora.getDate() - DATA_INICIO_RELACIONAMENTO.getDate();

        // Ajustes (se o mês/dia atual for anterior ao de início)
        if (dias < 0) {
            meses--;
            const diaAnterior = new Date(agora.getFullYear(), agora.getMonth(), 0).getDate();
            dias += diaAnterior; // Adiciona os dias do mês anterior
        }
        if (meses < 0) {
            anos--;
            meses += 12;
        }

        // --- Cálculo de Horas, Minutos e Segundos (Tempo restante no dia atual) ---
        // Pega apenas a diferença de milissegundos dentro do dia
        const tempoRestanteDoDia = diferenca % MS_POR_DIA; 
        let milissegundosRestantes = tempoRestanteDoDia;

        const horas = Math.floor(milissegundosRestantes / MS_POR_HORA);
        milissegundosRestantes %= MS_POR_HORA;
        
        const minutos = Math.floor(milissegundosRestantes / MS_POR_MINUTO);
        milissegundosRestantes %= MS_POR_MINUTO;
        
        const segundos = Math.floor(milissegundosRestantes / MS_POR_SEGUNDO);

        // Formatação
        cronometroElemento.textContent = 
            `${anos} anos, ${meses} meses, ${dias} dias, ${horas} horas, ${minutos} minutos e ${segundos} segundos`;
    }

    function iniciarCronometro() {
        // Garante que o cronômetro seja preenchido imediatamente
        atualizarCronometro(); 
        // Atualiza a cada segundo
        setInterval(atualizarCronometro, 1000); 
    }
    // ------------------------------------------------------------------


    // --- LÓGICA DO BOTÃO E TRANSIÇÃO DE TELA --- (Removida, pois o conteúdo principal é exibido por padrão)
    // botaoClique.addEventListener('click', function() {
        
    //     // 2. INCREMENTA E SALVA O VALOR SOMENTE NO CLIQUE
    //     let contagemAtual = parseInt(localStorage.getItem('contagemDeAberturas') || 0);
    //     contagemAtual++;
    //     localStorage.setItem('contagemDeAberturas', contagemAtual);
        
    //     // Esconde a tela inicial e mostra o conteúdo principal
    //     telaInicial.classList.add('hidden');
    //     conteudoPrincipal.classList.remove('hidden');

    //     // Inicia as funcionalidades do conteúdo principal
    //     iniciarCronometro();
    //     iniciarScrollAutomatico(); 
    // });

    // Eventos para pausar/retomar o scroll da galeria
    if (galeria) {
         galeria.addEventListener('mouseenter', pararScrollAutomatico);
         galeria.addEventListener('mouseleave', iniciarScrollAutomatico);
    }
   

    // --- INICIALIZAÇÃO NO CARREGAMENTO DA PÁGINA ---
    // Agora o cronômetro e o scroll automático são iniciados diretamente no carregamento.
    iniciarCronometro();
    iniciarScrollAutomatico();
});
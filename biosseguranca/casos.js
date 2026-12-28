// Biossegurança — "Vista o profissional". Casos fictícios (HMC 2 · 2º período).
// Revisado pelo professor (11/11/2026). Valores laboratoriais sempre com referência.
// Itens: status "sim" = necessário | "nao" = não indicado nesta tarefa | "dep" = depende da situação.

window.ITENS = [
  { id: "gel",       nome: "Higiene das mãos",        curto: "Álcool gel",        slot: null },
  { id: "avental",   nome: "Avental de manga longa",  curto: "Avental",           slot: "corpo" },
  { id: "luvas",     nome: "Luvas de procedimento",   curto: "Luvas",             slot: "maos" },
  { id: "cirurgica", nome: "Máscara cirúrgica",       curto: "Máscara cirúrgica", slot: "face" },
  { id: "n95",       nome: "Respirador PFF2/N95",     curto: "PFF2 / N95",        slot: "face" },
  { id: "oculos",    nome: "Óculos de proteção",      curto: "Óculos",            slot: "olhos" },
  { id: "gorro",     nome: "Gorro descartável",       curto: "Gorro",             slot: "cabeca" },
];
window.CAMADAS = ["avental", "luvas", "cirurgica", "n95", "oculos", "gorro"];
window.ORDEM_PARAMENTACAO = ["gel", "avental", "cirurgica|n95", "oculos", "gel", "luvas"];

// Vídeos (YouTube). Conferidos por oEmbed em 09/11/2026.
const V = {
  maos:      { yt: "ZnSjFr6J9HI", t: "Fricção das mãos com preparação alcoólica", fonte: "Organização Mundial da Saúde (OMS) · em inglês, sem fala" },
  meningeos: { yt: "QsXCXa_BhDw", t: "Rigidez de nuca, sinais de Kernig e Brudzinski", fonte: "E-Pulsepoints · em inglês (ative a legenda)" },
  kernig:    { yt: "rJ-5AFuP3YA", t: "Sinal de Kernig (33 s)", fonte: "MDforAll · em inglês" },
  lasegue:   { yt: "LdAD9GNv8FI", t: "Sinal de Lasègue (elevação da perna estendida)", fonte: "Physiotutors · em inglês. O vídeo mostra o teste na dor lombar com radiculopatia; na meningite, a dor costuma ser bilateral." },
  pff2:      { yt: "j-pNsWlPa2E", t: "Como colocar a PFF2/N95 e checar a vedação", fonte: "SESI · em português" },
  epi:       { yt: "6kJ7mpbBqi4", t: "Paramentação e desparamentação de EPI", fonte: "TV UFS (Habilite-se) · em português" },
};
window.VIDEOS = V;

window.CASOS = [
  {
    n: 1, id: "c1", precaucao: "Padrão", rotulo: "Precaução padrão",
    cena: "s1", ator: "p1",
    titulo: "Icterícia há 5 dias",
    resumo: "Mulher, 24 anos, internada com icterícia, colúria e náuseas há 5 dias. Anti-HAV IgM reagente.",
    tarefa: "Você vai examinar o abdome e palpar o fígado.",
    blocos: [
      { t: "História", h: `Há 10 dias: febre baixa, mal-estar e dor no corpo. Há 5 dias: <b>icterícia</b>, <b>colúria</b>, fezes claras, náuseas e <b>hiporexia</b>. Dor leve em hipocôndrio direito. Voltou há 4 semanas de uma viagem em que bebeu água sem tratamento. Não usa álcool nem medicamentos. Não vacinada para hepatite A.` },
      { t: "Exame físico", h: `Lúcida, orientada, deambula sem auxílio. Ictérica (2+/4+). <b>Continente</b>, sem uso de fraldas, sem diarreia.<br>PA 112×70 mmHg · FC 76 bpm · FR 16 irpm · Tax 36,8 °C · SatO₂ 98% em ar ambiente.<br>Abdome: fígado palpável a 2 cm do rebordo costal direito, borda romba, levemente doloroso. Baço não palpável. Sem ascite. Sem <i>flapping</i>.` },
      { t: "Exames complementares", tab: [
        ["AST (TGO)", "1.250 U/L", "até 32 U/L (mulheres)"],
        ["ALT (TGP)", "1.840 U/L", "até 33 U/L (mulheres)"],
        ["Bilirrubina total", "6,8 mg/dL", "0,3–1,2 mg/dL"],
        ["Bilirrubina direta", "5,1 mg/dL", "até 0,3 mg/dL"],
        ["INR", "1,1", "0,8–1,2"],
        ["Anti-HAV IgM", "reagente", "não reagente"],
        ["HBsAg · anti-HBc IgM · anti-HCV", "não reagentes", "não reagentes"],
      ] },
    ],
    recursos: [V.maos],
    mecanismo: "Fecal-oral. Não é respiratória — o erro clássico é responder \"aerossol\".",
    itens: {
      gel:       ["sim", "Sempre: antes e depois de tocar a paciente (5 momentos da OMS)."],
      avental:   ["nao", "Sem risco de respingo de sangue ou secreções nesta tarefa."],
      luvas:     ["nao", "Pele íntegra, sem contato com fluidos. Luvas só se houver sangue, secreções, mucosas ou pele não íntegra. Luva no lugar da higiene das mãos piora a proteção: a luva também carrega o microrganismo para a próxima superfície."],
      cirurgica: ["nao", "A transmissão não é respiratória."],
      n95:       ["nao", "Hepatite A não se transmite por aerossol."],
      oculos:    ["nao", "Sem risco de respingo."],
      gorro:     ["nao", "Gorro não faz parte das precauções padrão, de contato, gotículas ou aerossóis. A Anvisa indica gorro em procedimentos que geram aerossol (ex.: intubação na COVID-19)."],
    },
    virada: "E se ela estivesse incontinente ou usando fraldas? Acrescenta-se precaução de CONTATO (avental + luvas): até 1 semana do início dos sintomas em maiores de 14 anos; 2 semanas entre 3 e 14 anos; toda a internação abaixo de 3 anos.",
    extras: {
      quarto: "Sem restrição: pode ficar em enfermaria comum. Banheiro de uso habitual com limpeza de rotina.",
      notifica: [true, "Hepatites virais são de notificação compulsória semanal (SINAN). Ajuda a vigilância a achar a fonte (água, alimento) e os contatos."],
      contatos: "Orientar os contatos domiciliares sobre higiene das mãos, cuidado com água e alimentos e sinais de alerta (olhos amarelos, urina escura, fezes claras), que podem aparecer em 15 a 50 dias. Não há imunoglobulina para os contatos no SUS. Crianças da casa sem a dose do calendário (15 meses a 4 anos) atualizam a vacina; quem tem doença do fígado ou imunodepressão é avaliado no CRIE.",
      vacina: "A vacina contra hepatite A entrou no calendário infantil do SUS em 2014 (dose única aos 15 meses). Ela nasceu antes disso e não foi vacinada — por isso continuava suscetível.",
    },
    placa: "Sem placa de isolamento: a precaução padrão vale para todos os pacientes.",
  },
  {
    n: 2, id: "c2", precaucao: "Gotículas", rotulo: "Precaução para gotículas",
    cena: "s2", ator: "p2",
    titulo: "Febre, rigidez de nuca e petéquias",
    resumo: "Homem, 19 anos, febre alta, cefaleia e vômitos há 12 horas; petéquias há 4 horas. Suspeita de doença meningocócica.",
    tarefa: "Você vai fazer o exame neurológico à beira do leito.",
    blocos: [
      { t: "História", h: `Há 12 horas: febre de 39,5 °C, <b>cefaleia</b> intensa, vômitos e <b>fotofobia</b>. Há 4 horas, a mãe notou manchas vermelhas nas pernas. Mora em república estudantil. <b>Ceftriaxona</b> iniciada há 4 horas, logo após a coleta do líquor. Cartão vacinal: não recebeu a vacina meningocócica na adolescência.` },
      { t: "Exame físico", h: `Sonolento, desperta ao chamado. Glasgow 14 (normal: 15).<br>PA 104×62 mmHg · FC 118 bpm · FR 22 irpm · Tax 39,4 °C · SatO₂ 97% em ar ambiente.<br><b>Rigidez de nuca</b> presente. <b>Sinal de Kernig</b> e <b>sinal de Brudzinski</b> positivos. <b>Sinal de Lasègue</b> positivo bilateralmente.<br>Pele: <b>petéquias</b> em membros inferiores que não desaparecem à digitopressão.` },
      { t: "Exames complementares", tab: [
        ["Leucócitos", "22.400/mm³", "4.000–11.000/mm³"],
        ["Bastões", "15%", "até 5%"],
        ["Plaquetas", "98.000/mm³", "150.000–450.000/mm³"],
        ["PCR (proteína C-reativa)", "210 mg/L", "até 5 mg/L"],
        ["Lactato", "3,2 mmol/L", "até 2 mmol/L"],
        ["LCR · aspecto", "turvo", "límpido"],
        ["LCR · células", "2.400/mm³ (90% neutrófilos)", "até 5/mm³"],
        ["LCR · proteína", "220 mg/dL", "15–45 mg/dL"],
        ["LCR · glicose", "18 mg/dL (glicemia no mesmo momento: 110 mg/dL)", "40–70 mg/dL (cerca de 2/3 da glicemia)"],
        ["LCR · Gram", "diplococos gram-negativos", "ausência de bactérias"],
      ] },
    ],
    recursos: [V.meningeos, V.kernig, V.lasegue],
    mecanismo: "Gotículas respiratórias (maiores que 5 µm), que caem a cerca de 1 metro de quem tosse, fala ou espirra. A precaução vai até completar 24 horas de antibiótico eficaz.",
    itens: {
      gel:       ["sim", "Sempre."],
      avental:   ["nao", "Exame neurológico sem risco de respingo."],
      luvas:     ["nao", "Pele íntegra, sem fluidos."],
      cirurgica: ["sim", "Máscara cirúrgica ao entrar no quarto (você ficará a menos de 1 metro)."],
      n95:       ["dep", "Depende: protege, mas não é necessária no exame — guarde para procedimento que gera aerossol (intubação, aspiração)."],
      oculos:    ["nao", "Sem risco de respingo neste exame."],
      gorro:     ["nao", "Não faz parte desta precaução; entra só em procedimento que gera aerossol."],
    },
    virada: "E se for preciso intubar? É procedimento que gera aerossol e respingos: proteja boca, nariz e olhos — PFF2/N95 (preferida pela maioria dos serviços), óculos ou protetor facial, avental e luvas. Quem intubou ou aspirou SEM esse EPI antes de 24 horas de ceftriaxona recebe quimioprofilaxia.",
    extras: {
      quarto: "Quarto privativo (ou coorte com o mesmo agente). Não precisa de pressão negativa. A Anvisa recomenda porta fechada e, se possível, janela aberta. Leitos (e acompanhante) a pelo menos 1 metro. Mantém-se até completar 24 horas de antibiótico eficaz. (Gotículas: Protocolo Anvisa 2025, Apêndice A, p. 40.)",
      notifica: [true, "Doença meningocócica: notificação <b>IMEDIATA (em até 24 horas), já na suspeita</b>, às secretarias municipal e estadual de saúde — a vigilância precisa achar os contatos a tempo da quimioprofilaxia."],
      contatos: "<b>Quimioprofilaxia</b> para os contatos próximos, do período de 10 dias antes dos sintomas até 24 horas de tratamento: mesmo domicílio ou dormitório da república, beijo ou troca de saliva, 4 horas ou mais a até 1 metro em ambiente fechado, ou 5 dias ou mais de convívio próximo (sala de aula, trabalho). O quanto antes, de preferência nas primeiras 24 horas; depois de 10 dias tem pouco valor. Esquema: rifampicina por 2 dias (ou ceftriaxona dose única; ciprofloxacino dose única a partir de 18 anos; na gestante, ceftriaxona). <b>Profissional de saúde só recebe</b> se fez procedimento que gera aerossol (intubação, aspiração, sonda nasogástrica, boca a boca) <b>sem</b> o EPI adequado antes de 24 horas de ceftriaxona.",
      vacina: "Meningocócica C e ACWY fazem parte do calendário de crianças e adolescentes. Contatos não vacinados atualizam o cartão.",
    },
    placa: "Quarto privativo (ou coorte). No transporte, o paciente usa máscara cirúrgica.",
  },
  {
    n: 3, id: "c3", precaucao: "Aerossóis", rotulo: "Precaução para aerossóis",
    cena: "s3", ator: "p3",
    titulo: "Tosse há 5 semanas",
    resumo: "Homem, 45 anos, tosse produtiva há 5 semanas, febre vespertina, sudorese noturna e perda de 7 kg. Baciloscopia positiva.",
    tarefa: "Você vai fazer a anamnese e auscultar os pulmões.",
    blocos: [
      { t: "História", h: `Tosse com expectoração há 5 semanas, às vezes com raias de sangue (<b>escarro hemoptoico</b>). <b>Febre vespertina</b>, <b>sudorese noturna</b> e perda de 7 kg. Tabagista (20 maços-ano). Um colega de trabalho tratou tuberculose no ano passado. Ainda não iniciou tratamento.` },
      { t: "Exame físico", h: `Emagrecido, IMC 18,2 kg/m² (adequado: 18,5–24,9).<br>PA 118×74 mmHg · FC 96 bpm · FR 20 irpm · Tax 37,8 °C · SatO₂ 95% em ar ambiente.<br>Ausculta: <b>estertores crepitantes</b> no ápice do pulmão direito.` },
      { t: "Exames complementares", tab: [
        ["Radiografia de tórax", "consolidação com cavidade no lobo superior direito", "sem alterações"],
        ["Baciloscopia do escarro (BAAR)", "positiva (++)", "negativa"],
        ["TRM-TB", "MTB detectado, sem resistência à rifampicina", "não detectado"],
        ["Anti-HIV (teste rápido)", "não reagente", "não reagente"],
        ["Hemoglobina", "11,8 g/dL", "13,5–17,5 g/dL"],
      ] },
    ],
    recursos: [V.pff2],
    mecanismo: "Aerossóis (partículas menores que 5 µm), que ficam suspensos no ar e percorrem longas distâncias.",
    itens: {
      gel:       ["sim", "Sempre."],
      avental:   ["nao", "Sem risco de respingo nesta tarefa."],
      luvas:     ["nao", "Pele íntegra, sem fluidos."],
      cirurgica: ["nao", "A máscara cirúrgica NÃO protege o profissional contra aerossóis — ela é para o paciente, no transporte."],
      n95:       ["sim", "PFF2/N95 colocada ANTES de entrar, com verificação de vedação a cada uso (inspire fundo: a máscara deve retrair). Retirar só depois de sair do quarto."],
      oculos:    ["nao", "Sem risco de respingo."],
      gorro:     ["nao", "Não faz parte desta precaução; entra só em procedimento que gera aerossol."],
    },
    virada: "E quando o paciente sair para fazer exame? Ele usa máscara cirúrgica durante o transporte.",
    extras: {
      quarto: "Quarto privativo, <b>porta sempre fechada</b>, com <b>pressão negativa</b>: o ar entra pela fresta da porta e sai por exaustão para o lado de fora (ou passa por filtro HEPA), com pelo menos 6 trocas de ar por hora (12 em quartos novos). De preferência com <b>antessala</b>, onde o profissional coloca a PFF2 antes de entrar e a retira depois de sair. Sem quarto de pressão negativa: quarto privativo, porta fechada e janela aberta para área externa. Acompanhantes e visitantes também usam PFF2 ao entrar.",
      ar: true,
      notifica: [true, "Tuberculose: notificação compulsória semanal (SINAN). Dispara a investigação dos contatos."],
      contatos: "Não há quimioprofilaxia de urgência como no meningococo. Os <b>contatos</b> (família, colegas de trabalho) passam por consulta: quem tem tosse ou outros sintomas é investigado para tuberculose ativa; quem não tem sintomas faz prova tuberculínica (ou IGRA). Se der positiva, a radiografia exclui doença e a pessoa recebe tratamento da <b>infecção latente</b> (ILTB), que também é notificado.",
      vacina: "A BCG (ao nascer) protege a criança contra formas graves, mas não impede a tuberculose pulmonar do adulto. Profissionais de saúde fazem prova tuberculínica na admissão e, se der negativa, repetem a cada ano quando trabalham em locais de risco.",
    },
    placa: "Quarto privativo, porta fechada, idealmente com pressão negativa. Sai do isolamento com duas baciloscopias de escarro negativas, em dias diferentes, a partir da 2ª semana de tratamento — o tempo de tratamento sozinho não basta.",
  },
  {
    n: 4, id: "c4", precaucao: "Contato", rotulo: "Precaução de contato",
    cena: "s4", ator: "p4",
    titulo: "Transferido da UTI com KPC",
    resumo: "Homem, 67 anos, 18 dias de UTI por pneumonia grave. ITU por Klebsiella pneumoniae produtora de carbapenemase (KPC).",
    tarefa: "Você vai examiná-lo e conferir a fixação da sonda vesical e o aspecto da urina, sem abrir o sistema.",
    blocos: [
      { t: "História", h: `Internado há 18 dias na UTI por pneumonia grave, 10 dias em ventilação mecânica. No 12º dia de UTI teve febre por <b>ITU</b> relacionada à <b>sonda vesical de demora</b>, tratada com ceftazidima-avibactam por 7 dias. A sonda foi trocada e é mantida por retenção urinária. Evoluiu bem e foi transferido para a enfermaria. A CCIH avisa que ele permanece em precaução por bactéria multirresistente. <i>(Caso do Prof. Bruno Bizinelli.)</i>` },
      { t: "Exame físico", h: `Consciente, orientado, em ar ambiente.<br>PA 128×78 mmHg · FC 84 bpm · FR 18 irpm · Tax 36,6 °C · SatO₂ 96% em ar ambiente.<br>Sonda vesical de demora com urina clara. Acesso venoso periférico no antebraço esquerdo, sem sinais de infecção.` },
      { t: "Exames complementares", tab: [
        ["Urocultura (12º dia de UTI)", "&gt; 100.000 UFC/mL de <i>Klebsiella pneumoniae</i>", "significativa a partir de 100.000 UFC/mL"],
        ["Pesquisa de carbapenemase", "KPC detectada", "não detectada"],
        ["Antibiograma", "resistente a carbapenêmicos e cefalosporinas; sensível a ceftazidima-avibactam", "—"],
        ["<b>Exames de hoje</b>", "", ""],
        ["Leucócitos", "9.800/mm³", "4.000–11.000/mm³"],
        ["PCR (proteína C-reativa)", "18 mg/L", "até 5 mg/L"],
      ] },
    ],
    recursos: [V.epi, V.maos],
    mecanismo: "Contato direto (mãos do profissional) e indireto (superfícies e equipamentos).",
    itens: {
      gel:       ["sim", "Antes de vestir e logo após retirar os EPI."],
      avental:   ["sim", "Avental de manga longa ao entrar no quarto."],
      luvas:     ["sim", "Luvas de procedimento ao entrar no quarto."],
      cirurgica: ["nao", "A precaução de contato não exige máscara. Pela precaução padrão, máscara + óculos só se houver risco de respingo (ex.: esvaziar a bolsa coletora)."],
      n95:       ["nao", "KPC não exige máscara."],
      oculos:    ["nao", "Só se houver risco de respingo (ex.: esvaziar a bolsa coletora)."],
      gorro:     ["nao", "Não faz parte desta precaução; entra só em procedimento que gera aerossol."],
    },
    virada: "E o estetoscópio? Exclusivo do paciente ou desinfetado antes de usar em outro.",
    extras: {
      quarto: "Quarto privativo ou coorte com pacientes com o mesmo microrganismo. Carrinho de EPI na porta. Equipamentos exclusivos (estetoscópio, esfigmomanômetro, termômetro); o que não puder ser exclusivo é desinfetado a cada uso. Banheiro exclusivo ou cadeira sanitária; de preferência, equipe de enfermagem exclusiva. Acompanhante e visitas também usam avental e luvas. Limpeza das superfícies tocadas várias vezes ao dia. Em geral, mantém-se até a alta, a critério da CCIH.",
      notifica: [false, "Não está na lista nacional do SINAN. Mas a <b>CCIH</b> registra o caso, sinaliza o prontuário, inclui o microrganismo nos indicadores de IRAS e resistência enviados à Anvisa e avisa a coordenação de controle de infecção do município ou do estado. Se houver surto, faz também a notificação de surto."],
      contatos: "O colega de quarto anterior pode ser rastreado (swab retal) conforme o protocolo da CCIH.",
      vacina: "Não há vacina contra KPC. A prevenção é higiene das mãos, precaução de contato e uso racional de antibióticos.",
    },
    placa: "Quarto privativo ou coorte com pacientes com o mesmo microrganismo.",
  },
  {
    n: 5, id: "c5", precaucao: "Aerossóis + contato", rotulo: "Aerossóis + contato",
    cena: "s5", ator: "p5",
    titulo: "Catapora com a perna vermelha",
    resumo: "Menino, 5 anos, não vacinado, com catapora há 4 dias. Há 1 dia, febre voltou e a perna direita ficou vermelha, quente e inchada. Internado para antibiótico na veia.",
    tarefa: "Você vai examinar a pele e a perna dele.",
    blocos: [
      { t: "História", h: `Há 4 dias: febre e <b>lesões vesiculares</b> que coçam, começando no tronco e espalhando para rosto, couro cabeludo e braços. Vários colegas da escola de educação infantil tiveram catapora no mês passado. Há 1 dia: a febre voltou mais alta e a perna direita ficou vermelha, quente, inchada e dolorida, onde ele coçou uma lesão. <b>Não é vacinado</b>: a família perdeu as doses de 15 meses e 4 anos. Está com a mãe como acompanhante, que diz ter tido catapora na infância.` },
      { t: "Exame físico", h: `Ativo, mas irritado.<br>FC 128 bpm (referência para 5 anos: 80–120) · FR 24 irpm (referência: 20–28) · Tax 38,9 °C · SatO₂ 97% em ar ambiente · peso 19 kg.<br>Pele: dezenas de lesões em <b>estágios diferentes</b> ao mesmo tempo — pápulas, vesículas e crostas — em tronco, face, couro cabeludo e membros.<br>Perna direita: área de <b>celulite</b> de 8 × 6 cm, vermelha, quente e dolorosa, ao redor de uma lesão escoriada.` },
      { t: "Exames complementares", tab: [
        ["Leucócitos", "18.500/mm³", "5.500–15.500/mm³ (4–5 anos)"],
        ["Neutrófilos", "14.400/mm³ (78%)", "1.500–8.500/mm³"],
        ["PCR (proteína C-reativa)", "86 mg/L", "até 5 mg/L"],
        ["Hemocultura", "em andamento", "sem crescimento"],
        ["Pesquisa do DNA do VZV por PCR (reação em cadeia da polimerase) no líquido da vesícula", "detectado", "não detectado"],
      ] },
    ],
    recursos: [V.epi, V.pff2],
    mecanismo: "Aerossóis (o vírus fica suspenso no ar) <b>e</b> contato com o líquido das vesículas. Duas precauções somadas, até todas as lesões virarem crosta. A celulite é uma infecção bacteriana secundária, por coçar as lesões.",
    itens: {
      gel:       ["sim", "Sempre."],
      avental:   ["sim", "Avental: contato com lesões que contêm vírus."],
      luvas:     ["sim", "Luvas: vai tocar a pele com vesículas e a celulite."],
      cirurgica: ["nao", "Não protege contra aerossóis."],
      n95:       ["sim", "PFF2/N95 antes de entrar, retirada fora do quarto. Só profissionais imunes (já tiveram varicela ou receberam 2 doses da vacina) devem atendê-lo."],
      oculos:    ["nao", "Sem risco de respingo neste exame."],
      gorro:     ["nao", "Não faz parte desta precaução; entra só em procedimento que gera aerossol."],
    },
    virada: "A técnica de enfermagem escalada para este quarto está grávida de 20 semanas e não lembra se teve catapora. Ela pode cuidar dele?",
    extras: {
      gestante: "<b>Não.</b> Gestante sem imunidade comprovada não deve cuidar de paciente com varicela — na gestante a varicela pode causar pneumonia grave e, na primeira metade da gestação, <b>síndrome da varicela congênita</b> no bebê. Se ela já foi exposta (1 hora ou mais no mesmo ambiente) e não tem história segura de varicela nem de vacina, é considerada suscetível: <b>imunoglobulina antivaricela-zóster (IGHAVZ) em até 96 horas</b>, em qualquer fase da gestação, no CRIE. A sorologia (IgG) ajuda se sair a tempo, mas não deve atrasar a IGHAVZ. Fica afastada da assistência do 8º ao 28º dia após o contato. A vacina é de vírus vivo e é <b>contraindicada na gestação</b>.",
      quarto: "Quarto privativo, <b>porta fechada</b>, idealmente com <b>pressão negativa</b> e antessala — como na tuberculose. Atendem, de preferência, só profissionais imunes (já tiveram varicela ou têm 2 doses de vacina). A mãe pode ser a acompanhante porque já teve catapora: acompanhante único, sem revezar e sem circular por outras áreas do hospital. Mantém-se até todas as lesões estarem em crosta.",
      ar: true,
      notifica: [true, "Varicela é de notificação compulsória quando é <b>caso grave internado ou óbito</b> — notificação imediata. Este caso (internado por complicação) é notificado. Surtos em escola também são registrados pela vigilância (NotSurto/SINAN)."],
      contatos: "Colegas da escola, irmãos e outras crianças do andar que não tiveram catapora e não foram vacinados: <b>vacina em até 120 horas (5 dias)</b> após o contato (a partir dos 9 meses). <b>Menores de 9 meses, gestantes e imunodeprimidos</b> suscetíveis: <b>IGHAVZ em até 96 horas</b>. Conta como contato ficar 1 hora ou mais no mesmo ambiente fechado ou dividir o quarto. No hospital, um único caso já conta como surto: pacientes suscetíveis expostos ficam em isolamento do 8º ao 21º dia (até o 28º se receberam IGHAVZ). Na escola, a exposição começou 1 a 2 dias antes das lesões — o prazo da vacina pode já estar se esgotando. A criança só volta à escola quando todas as lesões estiverem em crosta.",
      vacina: "A varicela está no calendário infantil: <b>2 doses da vacina varicela, aos 15 meses e aos 4 anos</b>. Ele não recebeu nenhuma. Depois desta catapora ele já terá imunidade e não precisa mais dessa vacina — mas é a hora de revisar o resto do cartão com a família (por exemplo, a tríplice viral aos 12 e 15 meses). Profissional de saúde suscetível também deve se vacinar (2 doses).",
    },
    placa: "Duas placas na porta: aerossóis + contato.",
  },
];

// Termos com legenda ao passar o mouse (ou tocar). Inclui siglas e palavras que o 2º período ainda não conhece.
window.TERMOS = {
  "Anti-HAV IgM": "anticorpo IgM contra o vírus da hepatite A — indica infecção recente",
  "anti-HBc IgM": "anticorpo IgM contra o núcleo do vírus da hepatite B — infecção aguda por hepatite B",
  "anti-HCV": "anticorpo contra o vírus da hepatite C",
  "HBsAg": "antígeno de superfície do vírus da hepatite B",
  "icterícia": "coloração amarelada da pele e das mucosas por excesso de bilirrubina",
  "Ictérica": "com icterícia (pele e olhos amarelados)",
  "colúria": "urina escura, cor de chá ou de Coca-Cola, por bilirrubina na urina",
  "hiporexia": "redução do apetite",
  "hipocôndrio direito": "região do abdome abaixo das costelas, à direita, onde fica o fígado",
  "rebordo costal": "borda inferior das costelas",
  "flapping": "com os braços estendidos e os punhos para trás, as mãos caem e voltam, como bater de asas (asterixe) — sinal de encefalopatia por insuficiência hepática",
  "Continente": "controla a urina e as fezes",
  "AST (TGO)": "aspartato aminotransferase — enzima liberada na lesão das células do fígado",
  "ALT (TGP)": "alanina aminotransferase — enzima mais específica do fígado",
  "INR": "razão normalizada internacional — mede a coagulação; sobe na insuficiência hepática",
  "Bilirrubina direta": "bilirrubina já processada pelo fígado; sobe quando a excreção pela bile falha",
  "cefaleia": "dor de cabeça",
  "fotofobia": "incômodo ou dor com a luz",
  "Ceftriaxona": "antibiótico (cefalosporina de 3ª geração) usado na meningite bacteriana",
  "líquor": "líquido cefalorraquidiano, que envolve o cérebro e a medula; colhido por punção lombar",
  "Glasgow": "escala de coma de Glasgow: de 3 (coma profundo) a 15 (normal)",
  "Rigidez de nuca": "resistência à flexão passiva do pescoço — sinal de irritação das meninges",
  "Sinal de Kernig": "com quadril e joelho fletidos a 90°, a extensão do joelho provoca dor e resistência",
  "sinal de Brudzinski": "ao fletir o pescoço, o paciente flete involuntariamente quadris e joelhos",
  "Sinal de Lasègue": "a elevação da perna estendida provoca dor na face posterior da coxa",
  "petéquias": "pontos vermelhos na pele por pequenos sangramentos; não somem ao apertar",
  "digitopressão": "pressão com o dedo (ou um copo de vidro) sobre a mancha",
  "Bastões": "neutrófilos jovens; aumentam nas infecções bacterianas (\"desvio à esquerda\")",
  "Lactato": "marcador de má perfusão dos tecidos; sobe na sepse",
  "diplococos gram-negativos": "bactérias em pares, coradas de rosa no Gram — sugere meningococo (Neisseria meningitidis)",
  "quimioprofilaxia": "antibiótico para quem teve contato próximo, para evitar a doença",
  "escarro hemoptoico": "escarro com raias de sangue",
  "Febre vespertina": "febre que aparece no fim da tarde",
  "sudorese noturna": "suor excessivo durante a noite",
  "maços-ano": "carga do tabagismo: maços por dia × anos fumando",
  "estertores crepitantes": "ruído fino, como cabelo atritado perto do ouvido, ouvido na inspiração",
  "bacilífero": "que elimina bacilos no escarro — transmite tuberculose",
  "pressão negativa": "o ar entra no quarto (vindo do corredor) e é exaurido para o lado de fora, ou passa por filtro HEPA, sem escapar para o corredor",
  "sonda vesical de demora": "sonda que fica na bexiga drenando a urina para uma bolsa",
  "multirresistente": "bactéria resistente a várias classes de antibióticos",
  "carbapenemase": "enzima que destrói os carbapenêmicos, antibióticos de reserva",
  "ceftazidima-avibactam": "antibiótico reservado para algumas bactérias produtoras de carbapenemase, como a KPC",
  "coorte": "agrupar no mesmo quarto pacientes com o mesmo microrganismo",
  "UFC/mL": "unidades formadoras de colônia por mililitro",
  "Urocultura": "cultura da urina para identificar a bactéria",
  "Antibiograma": "teste que mostra a quais antibióticos a bactéria é sensível",
  "ventilação mecânica": "respiração por aparelho, com tubo na traqueia",
  "procedimento gerador de aerossol": "procedimento que espalha partículas pequenas no ar: intubação ou aspiração traqueal, ventilação não invasiva, reanimação cardiopulmonar, ventilação com bolsa antes da intubação, coleta de secreção nasotraqueal, broncoscopia",
  "exantema maculopapular": "manchas vermelhas na pele, algumas planas (máculas) e outras um pouco elevadas (pápulas)",
  "manchas de Koplik": "pontos brancos na mucosa da bochecha, típicos do sarampo",
  "dermátomo": "faixa de pele inervada por uma única raiz nervosa",
  "herpes-zóster": "reativação do vírus da varicela num nervo, com bolhas dolorosas em faixa",
  "imunocompetente": "com o sistema imunológico funcionando normalmente",
  "coriza": "secreção nasal",
  "guincho inspiratório": "ruído agudo ao puxar o ar depois do acesso de tosse",
  "CAT/SINAN": "Comunicação de Acidente de Trabalho / Sistema de Informação de Agravos de Notificação",
  "esporos": "formas de resistência de algumas bactérias, que sobrevivem ao álcool",
  "lesões vesiculares": "bolhas pequenas com líquido claro",
  "síndrome da varicela congênita": "malformações no bebê (pele, membros, olhos, cérebro) pela varicela na gestação",
  "IGHAVZ": "imunoglobulina humana antivaricela-zóster — anticorpos prontos, para quem não pode receber a vacina",
  "CRIE": "Centro de Referência para Imunobiológicos Especiais (do SUS)",
  "VZV": "vírus varicela-zóster, que causa a catapora e o herpes-zóster",
  "vírus vivo": "vacina feita com o vírus enfraquecido; contraindicada na gestação e na imunodepressão",
  "prova tuberculínica": "teste na pele (PPD) que mostra contato prévio com o bacilo da tuberculose",
  "IGRA": "exame de sangue que mostra infecção pelo bacilo da tuberculose (alternativa à prova tuberculínica)",
  "infecção latente": "o bacilo está no corpo, mas sem doença e sem transmissão",
  "BCG": "vacina contra formas graves de tuberculose, aplicada ao nascer",
  "filtro HEPA": "filtro de ar de alta eficiência (do inglês High Efficiency Particulate Air), que retém partículas muito pequenas",
  "antessala": "pequeno ambiente entre o corredor e o quarto, para vestir e tirar o EPI",
  "swab retal": "coleta com cotonete na região anal para pesquisar bactéria multirresistente",
  "SINAN": "Sistema de Informação de Agravos de Notificação",
  "IRAS": "infecções relacionadas à assistência à saúde",
  "Anvisa": "Agência Nacional de Vigilância Sanitária",
  "escabiose crostosa": "forma grave da sarna, com milhares de ácaros nas crostas; muito contagiosa",
  "prurido": "coceira",
  "intubação orotraqueal": "passagem de um tubo pela boca até a traqueia para ventilação mecânica",
  "RT-PCR": "exame que detecta o material genético do vírus",
  "protetor facial": "viseira transparente que cobre todo o rosto (face shield)",
  "IOT": "intubação orotraqueal",
  "celulite": "infecção bacteriana da pele e do tecido abaixo dela: vermelha, quente, inchada e dolorosa",
  "escoriada": "arranhada, com a pele lesada",
    "Hemocultura": "cultura do sangue para procurar bactéria",
  "PCR para VZV": "reação em cadeia da polimerase: exame que detecta o material genético do vírus — não confundir com PCR = proteína C-reativa",
  "COVID-19": "doença causada pelo coronavírus SARS-CoV-2",
  "SARS-CoV-2": "coronavírus que causa a COVID-19",
  "O₂": "oxigênio",
  "IgG": "anticorpo de memória; mostra infecção ou vacinação no passado (imunidade)",
  "Anti-HIV": "teste que detecta anticorpos contra o HIV",
  "ACWY": "vacina meningocócica contra os sorogrupos A, C, W e Y",
  "µm": "micrômetro: milésimo de milímetro",
  "SUS": "Sistema Único de Saúde",
  "ILTB": "infecção latente pela tuberculose",
  "sorologias": "exames de sangue que pesquisam anticorpos ou antígenos de infecções (ex.: HIV, hepatites B e C)",
  "paciente-fonte": "paciente cujo sangue causou o acidente",
  "perfurocortantes": "materiais que furam ou cortam (agulhas, lâminas, bisturis)",
  "profilaxia pós-exposição": "remédios antirretrovirais tomados logo após o acidente para evitar a infecção pelo HIV (PEP)",
  "desparamentação": "retirada dos EPI na ordem correta, para não se contaminar",
  "paramentação": "colocação dos EPI na ordem correta",
  "instituição de longa permanência": "casa de repouso / lar de idosos (ILPI)",
  "imunodeprimido": "com a defesa imunológica reduzida (ex.: quimioterapia, transplante)",
  "Clostridioides difficile": "bactéria que forma esporos e causa diarreia após uso de antibiótico",
  "Bordetella pertussis": "bactéria da coqueluche",
  "Sarcoptes scabiei": "ácaro que causa a sarna (escabiose)",
  "azitromicina": "antibiótico de 1ª escolha na coqueluche",
  "cateter nasal": "tubo fino nas narinas que fornece oxigênio",
  "herpes-zóster disseminado": "zóster espalhado por vários dermátomos; transmite como a varicela",
  "NotSurto": "módulo do SINAN para registrar surtos",
  "retenção urinária": "a bexiga não esvazia sozinha",
  // siglas
  "PA": "pressão arterial", "FC": "frequência cardíaca", "FR": "frequência respiratória",
  "Tax": "temperatura axilar", "SatO₂": "saturação periférica de oxigênio",
  "irpm": "incursões respiratórias por minuto", "bpm": "batimentos por minuto",
  "IMC": "índice de massa corporal (peso ÷ altura²)",
  "PCR": "proteína C-reativa, marcador de inflamação",
  "LCR": "líquido cefalorraquidiano (líquor)",
  "BAAR": "bacilo álcool-ácido resistente — como o da tuberculose aparece no microscópio",
  "TRM-TB": "teste rápido molecular para tuberculose (detecta o DNA do bacilo e resistência à rifampicina)",
  "MTB": "Mycobacterium tuberculosis, o bacilo da tuberculose",
  "HIV": "vírus da imunodeficiência humana",
  "KPC": "Klebsiella pneumoniae carbapenemase — enzima que destrói antibióticos de reserva; descrita primeiro na Klebsiella, mas pode estar em outras bactérias. No hospital, o termo também nomeia a bactéria que a produz",
  "ITU": "infecção do trato urinário",
  "UTI": "unidade de terapia intensiva",
  "CCIH": "Comissão de Controle de Infecção Hospitalar",
  "EPI": "equipamento de proteção individual",
  "PFF2": "peça facial filtrante classe 2 (padrão brasileiro): respirador que filtra aerossóis; considerada equivalente à N95",
  "N95": "respirador (padrão dos EUA) que filtra ao menos 95% de partículas muito pequenas (0,3 µm); equivale à PFF2",
  "OMS": "Organização Mundial da Saúde",
  "Gram": "coloração que separa bactérias em gram-positivas (roxas) e gram-negativas (rosas)",
};

window.REFERENCIAS = [
  { t: "Anvisa. Protocolo de Precauções e Isolamento em Serviços de Saúde (modelo), versão 1", d: "Brasília, 2025 · indicações e duração das precauções, sequência de paramentação", u: "https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/servicosdesaude/publicacoes/Protocolo5MedidasdePrecauoeIsolamentoFINAL.pdf" },
  { t: "Anvisa. Cartaz — Precauções padrão, de contato, para gotículas e para aerossóis", d: "Agência Nacional de Vigilância Sanitária", u: "https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/servicosdesaude/cartazes/cartaz_precaues.pdf" },
  { t: "Anvisa. Nota Técnica GVIMS/GGTES nº 01/2013 — enterobactérias multirresistentes", d: "KPC: precaução de contato, coorte, equipamentos exclusivos, culturas de vigilância", u: "https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/servicosdesaude/notas-tecnicas/notas-tecnicas-vigentes/nota-tecnica-gvims-ggtes-anvisa-no-01-2013/@@display-file/file" },
  { t: "Ministério da Saúde. Manual de Recomendações para o Controle da Tuberculose no Brasil, 2ª ed.", d: "Brasília, 2019 · medidas de controle de infecção (precaução para aerossóis, PFF2)", u: "https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/svsa/tuberculose/manual-de-recomendacoes-e-controle-da-tuberculose-no-brasil-2a-ed.pdf/view" },
  { t: "Ministério da Saúde. Protocolo de vigilância da infecção latente pelo Mycobacterium tuberculosis, 2ª ed.", d: "Brasília, 2022 · contatos e ILTB", u: "http://sitetb.saude.gov.br/download-2023/ILTB_Protocolo_de_vigilancia_da_ILTB_2022.pdf" },
  { t: "Ministério da Saúde. Guia de Vigilância em Saúde, 6ª ed. revisada, vol. 1", d: "Brasília, 2024 · doença meningocócica, varicela", u: "https://bvsms.saude.gov.br/bvs/publicacoes/guia_vigilancia_saude_6edrev_v1.pdf" },
  { t: "Ministério da Saúde. Guia de Vigilância em Saúde, 6ª ed. revisada, vol. 2", d: "Brasília, 2024 · hepatites virais", u: "https://bvsms.saude.gov.br/bvs/publicacoes/guia_vigilancia_saude_v2_6edrev.pdf" },
  { t: "Ministério da Saúde. Portaria GM/MS nº 6.734/2025 — Lista Nacional de Notificação Compulsória", d: "Anexo 1 do Anexo V da Portaria de Consolidação nº 4/2017", u: "https://bvsms.saude.gov.br/bvs/saudelegis/gm/2025/prt6734_31_03_2025.html" },
  { t: "Ministério da Saúde. Nota Técnica Conjunta nº 154/2024 — contatos e quimioprofilaxia na doença meningocócica", d: "DPNI/SVSA/MS · substitui as definições do Guia de Vigilância 2023", u: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/m/meningite/notas-tecnicas/nota-tecnica-conjunta-no-154-2024-dpni-svsa-ms" },
  { t: "Ministério da Saúde. Manual dos Centros de Referência para Imunobiológicos Especiais, 6ª ed.", d: "Brasília, 2023 · varicela: vacina pós-exposição até 120 h; IGHAVZ até 96 h (gestantes)", u: "http://bvsms.saude.gov.br/bvs/publicacoes/manual_centros_referencia_imunobiologicos_6ed.pdf" },
  { t: "Ministério da Saúde. Calendário Técnico Nacional de Vacinação 2026 (criança e adulto)", d: "DPNI/SVSA", u: "https://www.gov.br/saude/pt-br/vacinacao/calendario" },
  { t: "Ministério da Saúde. PCDT para Profilaxia Pós-Exposição de Risco (PEP) à Infecção pelo HIV, ISTs e Hepatites Virais", d: "Brasília, 2024 · acidente com material biológico", u: "http://bvsms.saude.gov.br/bvs/publicacoes/pcdt_pep_hiv_ist_hepatites.pdf" },
  { t: "Siegel JD et al. 2007 Guideline for Isolation Precautions (CDC/HICPAC)", d: "Am J Infect Control 2007;35:S65-S164", u: "https://doi.org/10.1016/j.ajic.2007.10.007" },
  { t: "Nelson NP et al. Prevention of Hepatitis A Virus Infection in the United States (ACIP)", d: "MMWR Recomm Rep 2020;69(5):1-38 · Appendix: precaução padrão; contato se fralda ou incontinência", u: "https://doi.org/10.15585/mmwr.rr6905a1" },
];

// avalia a seleção: {porItem:{id:{st,txt,marcado,veredito}}, faltou, sobrou, perfeito}
window.avaliar = function (caso, sel) {
  const r = { porItem: {}, faltou: [], sobrou: [] };
  for (const it of ITENS) {
    const [st, txt] = caso.itens[it.id];
    const marcado = sel.has(it.id);
    let v;
    // PFF2 no lugar da cirúrgica protege: a cirúrgica não conta como "faltou" (decisão de 11/11/2026)
    const coberta = it.id === "cirurgica" && !marcado && sel.has("n95") && caso.itens.n95[0] !== "nao";
    if (st === "sim") v = marcado ? "certo" : coberta ? "ok" : "faltou";
    else if (st === "nao") v = marcado ? "sobrou" : "ok";
    else v = marcado ? "dep" : "ok";
    if (v === "faltou") r.faltou.push(it.id);
    if (v === "sobrou") r.sobrou.push(it.id);
    r.porItem[it.id] = { st, txt, marcado, veredito: v };
  }
  r.perfeito = !r.faltou.length && !r.sobrou.length;
  return r;
};

// Envolve os termos do glossário em <span class="termo" data-d="..."> (ignora o que já está dentro de tags).
window.marcarTermos = function (html) {
  const chaves = Object.keys(TERMOS).sort((a, b) => b.length - a.length);
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp("(^|[^A-Za-zÀ-ÿ0-9₂-])(" + chaves.map(esc).join("|") + ")(?=$|[^A-Za-zÀ-ÿ0-9₂-])", "g");
  const usados = new Set();
  const out = html.split(/(<[^>]+>)/).map(p => p.startsWith("<") ? p : p.replace(re, (m, a, k) => {
    const chave = chaves.find(c => c === k);
    if (usados.has(chave)) return m;            // só a 1ª ocorrência de cada termo
    usados.add(chave);
    return `${a}<span class="termo" tabindex="0" data-d="${TERMOS[chave].replace(/"/g, "&quot;")}">${k}</span>`;
  })).join("");
  return out;
};

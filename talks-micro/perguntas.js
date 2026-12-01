// Perguntas da votação ao vivo — OneHeart Talks · Microcirculação coronariana e vasoespasmo (02/12/2026).
// Caso clínico real, totalmente anonimizado. Ids das perguntas: [a-z0-9]{1,12} (regra do Firebase).
window.PERGUNTAS = {
  q1: {
    n: 1,
    titulo: 'O próximo passo',
    texto: 'Homem de 79 anos. Angioplastia da descendente anterior em maio. Continua com <b>angina sem desencadeante claro</b> e cansaço após a angioplastia. Cintilografia <b>sem isquemia</b>; função do VE preservada.',
    pergunta: 'Qual o próximo passo mais útil?',
    opcoes: ['Aumentar o betabloqueador e reavaliar', 'Cateterismo com teste funcional', 'Angiotomografia das coronárias', 'Tranquilizar: dor não cardíaca'],
    certa: 1
  },
  q2: {
    n: 2,
    titulo: 'A microcirculação',
    texto: 'Descendente anterior, hiperemia com adenosina: <b>CFR 3,8</b> (normal ≥ 2,0–2,5) · <b>IMR 26</b> (normal &lt; 25) · <b>RRR 5,6</b> (normal ≥ 3,5).',
    pergunta: 'Como você classifica a microcirculação?',
    opcoes: ['Disfunção microvascular estrutural', 'Disfunção microvascular funcional', 'IMR limítrofe, reservas normais', 'Normal: IMR sem valor clínico'],
    certa: 2
  },
  q3: {
    n: 3,
    titulo: 'A angiografia',
    texto: 'Acetilcolina 200 µg na coronária esquerda: <b>dor típica</b>, TVNS, <b>infra de ST difuso com supra em aVR e V1</b>, hipotensão e bradicardia.',
    pergunta: 'O que provavelmente vamos ver na angiografia?',
    opcoes: ['Sem constrição epicárdica (espasmo microvascular)', 'Espasmo focal, só na descendente anterior', 'Dissecção coronária', 'Espasmo difuso, em vários territórios'],
    certa: 3
  },
  q4: {
    n: 4,
    titulo: 'O rechallenge',
    texto: 'Espasmo revertido com nitroglicerina IC. Em seguida, a <b>mesma dose de 200 µg</b> é repetida: sem dor, sem alteração do ECG, sem constrição.',
    pergunta: 'O que esse rechallenge negativo significa?',
    opcoes: ['O nitrato preveniu o espasmo', 'O primeiro teste foi falso-positivo', 'Há espasmo microvascular resistente', 'Taquifilaxia invalida o teste'],
    certa: 0
  }
};

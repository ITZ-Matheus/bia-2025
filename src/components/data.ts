import type { AudioTrack } from "./AudioMoments";

export const LETTER_TEXT = `Oi, Bianca.

2025 foi um ano muito marcante pra mim. Realizei sonhos que carrego desde criança: conquistei meu primeiro carro (e que carro kkkkk) e, profissionalmente, fui efetivado como desenvolvedor Full-Stack — algo que por muito tempo parecia distante, mas que hoje faz parte da minha realidade. Minha vida mudou de patamar em muitos sentidos.

Tudo isso foi planejado, construído aos poucos. Mas conhecer você não fazia parte de plano nenhum. Quando respondi um story seu bobo no Instagram, jamais imaginaria a pessoa incrível que eu estava prestes a descobrir, o tempo que passaríamos juntos — mesmo à distância —, os conselhos que você me deu e a vibe surreal que você transmite.

Você me lembrou o que é viver de verdade. E eu confesso que tinha esquecido disso. Estava muito focado na carreira, no desenvolvimento pessoal, em ganhar dinheiro e conquistar coisas. Não que minha ambição tenha diminuído depois de te conhecer, mas algo mudou: quando estou do seu lado, sinto uma paz tão boa no coração que eu não sei explicar. Sou meio ruim pra me expressar, eu sei… mas é uma energia tão limpa, tão leve. O seu olhar tem uma pureza tão linda que, perto de você, parece que eu volto a ser criança — onde as preocupações somem e tudo o que resta é sorrir e simplesmente estar ali.

Eu admiro muitas coisas em você: o sorriso, o olhar, o jeito… mas, acima de tudo, a sua alma. Existe uma leveza em você que não se encontra fácil. Quando eu estava perto de você, tudo parecia mais real, mais simples, mais sincero.

Teve uma noite que ficou guardada em mim de um jeito muito especial. Foi no dia 20 de novembro, seu aniversário. Naquela madrugada, eu te disse que poderia passar horas apenas te admirando — e, de alguma forma, foi exatamente isso que aconteceu. Da noite do dia 20 para o dia 21, o tempo passou sem pressa. Foram horas de silêncios confortáveis, conversas sonolentas e pequenos detalhes que só quem vive entende. Naquele momento, eu senti que Deus tinha atendido um pedido meu.

Teve também o dia em que a gente acabou virando a noite na rua. Você dormia suavemente no banco do carona, sem nenhuma preocupação, enquanto eu dirigia pra casa. Eu sempre tive um estilo de pilotagem um pouco mais agressivo, principalmente de madrugada, mas quando te vi ali, dormindo tranquila, senti que minha única missão naquele momento não era correr por adrenalina ou qualquer outra coisa — era te levar pra casa com calma, sem interromper o seu sono.

Eu estava completamente exausto, caindo de sono, mas quando percebi você dormindo ali, linda e plena, deixei a música bem baixinha pra não te incomodar. Coloquei o protetor pra cortar o sol que começava a nascer na estrada, só pra ele não bater em você, e segui viagem. Naquele dia, senti uma paz enorme no coração. Parecia que nada mais importava enquanto eu estava ao seu lado.

O que senti por você nunca foi sobre pressa, posse ou expectativa. Sempre foi algo limpo — de cuidado, presença e admiração. Poder dividir esse pedaço do ano com você foi um presente enorme pra mim.

Você marcou o meu 2025 de uma forma que eu jamais esperaria. Não sei como vai ser o futuro daqui pra frente e, sendo sincero, não estou me importando muito com isso agora. O que eu queria mesmo era criar mais histórias e momentos com você. Como naquela madrugada em que saí correndo a 200 km/h, dando tudo o que dava no banguela kkk, com a minha única preocupação sendo literalmente te ver — e mais nada.

Não me importa se no futuro eu for só um amigo seu ou algo além disso. Eu só sei que espero criar novas histórias com você ao meu lado em 2026. Porque, no fim das contas, como já dizia meu mano Hungria:
*do que vale o dinheiro? Do que vale a fama, se a mulher que eu quero está distante da minha cama?*

Te desejo um feliz Ano Novo e um 2026 incrível.

Com carinho,
Matheus
`;

/**
 * Duas sessões de fotos:
 * - MOMENTS: fotos “de momentos” (na página, descendo)
 * - PRINTS: prints / registros
 *
 * Dica: use date no formato YYYY-MM-DD para ordenar automaticamente da mais antiga pra mais recente.
 * Se não quiser ordenar por data ainda, pode deixar vazio.
 */
export type PhotoItem = {
  id: string;
  src: string;
  date?: string;     // você pode preencher depois: "2025-02-10"
  caption?: string;  // você pode preencher depois
};

export const MOMENTS: PhotoItem[] = [
  {
    id: "img-01",
    src: "/images/021dae64-9ac6-4761-812f-fc0e1e67f14d.jpg",
    date: "30/06/2025",
    caption: "Dois retardados kkkj",
  },
  {
    id: "img-02",
    src: "/images/0b31b9aa-e26d-451c-8a56-f35ef7eeb46d.jpg",
    date: "10/06/2025",
    caption: "Eu treinando com peso de gente",
  },
  {
    id: "img-03",
    src: "/images/105de940-97b7-44c3-b9a9-759c3bd4ce5d.jpg",
    date: "03/11/2025",
    caption: "Nesse dia você tinha bebido alguma coisa, certeza",
  },
  {
    id: "img-04",
    src: "/images/1ef0648f-c11d-44af-a444-61b3ee32682d.jpg",
    date: "26/10/2025",
    caption:
      "A gente conversava muito no Insta, sei nem dizer o porquê. Inimigos do WhatsApp kkkj",
  },
  {
    id: "img-05",
    src: "/images/21d3b967-fa21-4b16-969c-e61b20e118c6.jpg",
    date: "14/07/2025",
    caption:
      "Minha primeira vez em Embu. Nesse dia a gente deu um rolê breve pela cidade, com você me apresentando os lugares e o que essa cidade significava pra você. Passei pouco tempo lá, mas já percebi que se trata de um lugar bem especial pra sua pessoinha. Você também me falou sobre seu passado meio conturbado; na hora eu fiquei até um pouco assustado e inconformado. Achei estranho o fato de você ter vivido tantas experiências ruins e, mesmo assim, sorrir com tanta leveza. Nesse dia eu tava bem cansado, confesso que depois do evento eu queria mesmo era ir pra casa dormir kkkj, mas como eu sabia que seria um caos pra você voltar pra Embu de ônibus em pleno domingo à noite, eu já planejava te deixar em casa pagando um Uber ou dando outro jeito. Acabou que você fez o convite… e eu aceitei.",
  },
  {
    id: "img-06",
    src: "/images/2ffd1ad2-cdbc-42f8-9656-aaa52faf1585.jpg",
    date: "30/06/2025",
    caption: "kkkkkkkkk",
  },
  {
    id: "img-07",
    src: "/images/3908c523-4104-495c-8740-3370326130e2.jpg",
    date: "02/11/2025",
    caption: "Você com hiperfoco nas moedas kkk",
  },
  {
    id: "img-08",
    src: "/images/48ed8359-bbbf-4b57-9210-402999e47b43.jpg",
    date: "29/11/2025",
    caption:
      "Tilica me ajudando a lavar o carro. Momentos de você me chamar e a gente virar a madrugada dando rolê pela city.",
  },
  {
    id: "img-10",
    src: "/images/74111cf2-f4a1-4412-b7df-474678f41722.jpg",
    date: "25/10/2025",
    caption: "Não sei… achei fofo",
  },
  {
    id: "img-11",
    src: "/images/7d3fee79-b1a1-4886-9b2f-76e019035d21.jpg",
    date: "26/10/2025",
    caption: "Assassinando o Banguela quase na primeira semana de uso",
  },
  {
    id: "img-12",
    src: "/images/8cd6c9d5-ca33-4d74-b982-cb3f367ea0bc.jpg",
    date: "10/06/2025",
    caption: "Você treinando com peso de fisioterapia",
  },
  {
    id: "img-13",
    src: "/images/92016887-3afe-499c-8235-b161b2b55b73.jpg",
    date: "22/10/2025",
    caption: "Você se autoelogiando kkkkj",
  },
  {
    id: "img-14",
    src: "/images/94209b5c-e172-4bc3-961d-7a71c7a8dfa6.jpg",
    date: "14/07/2025",
    caption:
      "Essa foto eu tirei na varanda da casa da sua tia. Guardo esse momento na minha mente com muito carinho. Embu tem um lugar especial no meu coração.",
  },
  {
    id: "img-16",
    src: "/images/a4429122-f06a-4cea-b13e-e7e66c763bf5.jpg",
    date: "28/10/2025",
    caption: "Eu chorando por futebol e levando uns xingos",
  },
  {
    id: "img-17",
    src: "/images/a66ce74f-34cc-43bc-ba5c-da23641f14fd.jpg",
    date: "03/11/2025",
    caption: "Louca, maluca",
  },
  {
    id: "img-18",
    src: "/images/a88024a2-f7b8-4145-ad72-dd490a801e85.jpg",
    date: "03/11/2025",
    caption: "Você zoando a namorada do meu amigo KKKKKK",
  },
  {
    id: "img-19",
    src: "/images/a89ddce5-e2ff-4f45-b0e0-398b2bbbddc8.jpg",
    date: "29/11/2025",
    caption:
      "A gente vendo filme juntinhos no carro. Isso aqui foi o auge pra mim 🥺",
  },
  {
    id: "img-20",
    src: "/images/a9d2c3eb-c1b7-45fd-b31b-6f075cb997f9.jpg",
    date: "29/10/2025",
    caption:
      "Você dizendo que mulher que não faz nada tem 20 machos na DM, e eu dando minha sincera resposta",
  },
  {
    id: "img-21",
    src: "/images/acd9ccea-35e9-4cd1-82bc-477a557c99c7.jpg",
    date: "27/10/2025",
    caption: "Morra, carros elétricos",
  },
  {
    id: "img-22",
    src: "/images/d20577d7-9c07-470b-9457-5754e87126f6.jpg",
    date: "03/11/2025",
    caption: "Continuação da sua loucura às quase meia-noite",
  },
  {
    id: "img-23",
    src: "/images/d819bd6e-8360-4161-9d24-f7bdfd93dc53.jpg",
    date: "03/11/2025",
    caption:
      "Aqui você já tava corrigindo, mas eu achei engraçado kkkk",
  },
  {
    id: "img-24",
    src: "/images/a2175e81-37f7-425e-ba2a-ba120054b7b5.jpg",
    date: "14/07/2025",
    caption:
      "Dia em que fomos para o MID. Eu já tinha ido antes, mas essa foi mil vezes melhor que a anterior. Ver sua alegria no meio dos carros não tem preço. A gente parecia duas crianças num parque de diversão kk",
  },
  {
    id: "img-25",
    src: "/images/ce5d54a0-095f-4607-b329-f19b54ca343d.jpg",
    date: "17/10/2025",
    caption: "Dia em que comprei o Banguela",
  },
  {
    id: "img-26",
    src: "/images/ce5d54a0-095f-4607-b329-f19b54ca343d.jpg",
    date: "17/10/2025",
    caption:
      "Fiquei muito feliz com suas palavras. Nesse dia ninguém entendeu nada: eu chegando em casa com um puta carrão, sem nem saber como ia colocar na garagem KKKK",
  },
  {
    id: "img-27",
    src: "/images/25898621-90c7-4800-b6bb-0ba1456becf2.jpg",
    date: "29/11/2025",
    caption: "Você desmerecendo meu futuro Banguela",
  },
  {
    id: "img-28",
    src: "/images/mqdefault.jpg",
    date: "29/11/2025",
    caption: "- Alguns momentos depois -",
  },
  {
    id: "img-29",
    src: "/images/f1162053-d707-43de-aa22-0073bdddff1b.jpg",
    date: "29/11/2025",
    caption: '"Que porra de carro é esse?????" — foi o que ela disse 😏',
  },
];


export const PRINTS: PhotoItem[] = []; // quando você colocar prints, eu monto aqui também

export const TRACKS: AudioTrack[] = [
  { title: "Áudio 1", src: "/audios/WhatsApp%20Audio%202025-12-31%20at%2000.35.55.ogg" },
];
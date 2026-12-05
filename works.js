/*
  Lista de trabalhos do portfólio isaacEdits.
  Para adicionar um vídeo novo, copie uma linha e troque os dados:
    platform: "yt" (YouTube) ou "ig" (Instagram)
    id:       código do vídeo (youtube.com/watch?v=CODIGO, youtube.com/shorts/CODIGO ou instagram.com/reel/CODIGO)
    title:    título que aparece no card
    cat:      "podcast" | "color" | "cine" | "motion" | "ia" | "conteudo"
    format:   "h" (horizontal 16:9) ou "v" (vertical 9:16) — define em qual linha o vídeo aparece
    client:   opcional; nome do cliente (aparece como selo no card)
    views:    opcional; ex.: "12,7 mil views"
    dur:      opcional; duração (ex.: "1h36")
    thumb:    opcional; imagem própria em img/ (usado nos reels do Instagram)
  A ordem da lista é a ordem no site.
*/
window.WORKS = [
  /* ---------- HORIZONTAL 16:9 ---------- */
  { platform: "yt", id: "1o_Bca6Zk3M", format: "h", cat: "podcast", client: "Ads Cast", views: "12,7 mil views", dur: "1h36",
    title: "Ads Cast #115 · O bastidor de uma agência jurídica de 600k/mês" },
  { platform: "yt", id: "MFCv9I1N280", format: "h", cat: "podcast", client: "Ads Cast", views: "9,5 mil views", dur: "1h27",
    title: "Ads Cast #122 · Como escalar um SaaS até 1M em 12 meses" },
  { platform: "yt", id: "sCNEhfjKPig", format: "h", cat: "podcast", client: "Ads Cast", views: "4,5 mil views", dur: "32min",
    title: "Ads Cast #110 · Especial de Natal: erros, acertos e IA" },
  { platform: "yt", id: "J3o3l3aJdhg", format: "h", cat: "podcast", client: "Ads Cast", views: "3 mil views", dur: "1h20",
    title: "Ads Cast #133 · Como crescer uma operação de R$ 15 milhões" },
  { platform: "yt", id: "BhHEkb77h1U", format: "h", cat: "podcast", client: "Ads Cast", dur: "28min",
    title: "Ads Cast #154 · Black Friday 2026, API de WhatsApp e lives" },
  { platform: "yt", id: "q2Vk279zxCk", format: "h", cat: "podcast", client: "Ads Cast", dur: "1h29",
    title: "Ads Cast #147 · Vídeo com IA para empresas sem cara de IA" },
  { platform: "yt", id: "kfKZ2vBefgU", format: "h", cat: "podcast", client: "Ads Cast", dur: "1h27",
    title: "Ads Cast #146 · TikTok Shop: a live que vendeu mais que 1 mês de loja" },
  { platform: "yt", id: "IhzxZZf6j34", format: "h", cat: "conteudo", client: "Marcos Machado", dur: "11min",
    title: "Rotina de uma agência que vende +100 contratos em 1 mês" },
  { platform: "ig", id: "DeCkm9Dh_qw", format: "h", cat: "cine", views: "16 mil views", thumb: "img/ig-DeCkm9Dh_qw.webp",
    title: "Dia cinza em Florianópolis" },
  { platform: "ig", id: "DeUPVwJpK_V", format: "h", cat: "cine", thumb: "img/ig-DeUPVwJpK_V.webp",
    title: "Sol e calor no meio do caos" },

  /* ---------- VERTICAL 9:16 ---------- */
  { platform: "ig", id: "DewU3DBuoIR", format: "v", cat: "podcast", client: "Fernando Quilici", views: "34 mil views", thumb: "img/fq-DewU3DBuoIR.webp",
    title: "Como transformar 10 mil em 200 mil reais" },
  { platform: "yt", id: "_GHW0Bibei8", format: "v", cat: "ia", views: "32 mil views",
    title: "Minha relação com Claude" },
  { platform: "ig", id: "DezP1fVpLjM", format: "v", cat: "podcast", client: "Fernando Quilici", views: "27,9 mil views", thumb: "img/fq-DezP1fVpLjM.webp",
    title: "O CRM não funciona na sua empresa?" },
  { platform: "ig", id: "DgNTo5iRkQj", format: "v", cat: "podcast", client: "Fernando Quilici", views: "4,7 mil views", thumb: "img/fq-DgNTo5iRkQj.webp",
    title: "O aumento de R$ 50 que me fez pedir demissão" },
  { platform: "ig", id: "DewrB6upSPd", format: "v", cat: "podcast", client: "Fernando Quilici", views: "3,5 mil views", thumb: "img/fq-DewrB6upSPd.webp",
    title: "O novo marketing e a velha propaganda da TV" },
  { platform: "ig", id: "DdxsZ_LByCi", format: "v", cat: "color", views: "1,1 mil views", thumb: "img/ig-DdxsZ_LByCi.webp",
    title: "Color grading no iPhone 14: antes e depois" },
  { platform: "yt", id: "DhiElVtkUko", format: "v", cat: "conteudo", views: "1,7 mil views",
    title: "Kit básico de um videomaker em 2027" },
  { platform: "ig", id: "Dejsl6Pu1l4", format: "v", cat: "podcast", client: "Fernando Quilici", views: "1,6 mil views", thumb: "img/fq-Dejsl6Pu1l4.webp",
    title: "O futuro chegou para mudar o mercado" },
  { platform: "yt", id: "aq-HKWGmHd0", format: "v", cat: "motion", views: "1,5 mil views",
    title: "Por que a animação prende em 3 segundos" },
  { platform: "ig", id: "De9--Qopadc", format: "v", cat: "podcast", client: "Fernando Quilici", views: "1,5 mil views", thumb: "img/fq-De9--Qopadc.webp",
    title: "O poder da venda emocional" },
  { platform: "ig", id: "Dceg8v2PV8y", format: "v", cat: "color", thumb: "img/ig-Dceg8v2PV8y.webp",
    title: "Color grading S-Log3 → LUT" },
  { platform: "yt", id: "TMrApaIl_QQ", format: "v", cat: "cine", views: "1,2 mil views",
    title: "Quem está quieto está construindo" },
  { platform: "yt", id: "oLM4ZCK8DPQ", format: "v", cat: "motion", views: "1,4 mil views",
    title: "Motion graphic: como eu fiz" },
  { platform: "ig", id: "DeMtgyBh6gs", format: "v", cat: "cine", thumb: "img/ig-DeMtgyBh6gs.webp",
    title: "Chuva urbana" },
  { platform: "yt", id: "n3Hrz2TFGFY", format: "v", cat: "conteudo", views: "1,2 mil views",
    title: "O segredo dos grandes editores" },
  { platform: "yt", id: "KmqRUFeFATU", format: "v", cat: "color",
    title: "O segredo do color grading" },
  { platform: "yt", id: "wXjTEe4OIqo", format: "v", cat: "motion",
    title: "Por que algumas marcas ficam na mente" },
  { platform: "yt", id: "1rwHw9Scb3I", format: "v", cat: "ia",
    title: "Vídeo profissional com IA" },
  { platform: "ig", id: "Dfrtg5atMBQ", format: "v", cat: "conteudo", thumb: "img/ig-Dfrtg5atMBQ.webp",
    title: "Sala de reunião virou estúdio" },
  { platform: "yt", id: "4nu8trZlIPU", format: "v", cat: "motion",
    title: "Edição viral sem saber animação" },
  { platform: "yt", id: "Vldp4zzc69Y", format: "v", cat: "color",
    title: "Cores de cinema com uma Sony" },
  { platform: "yt", id: "noUsr3CM41c", format: "v", cat: "color",
    title: "Mesma cena. Só mudei a cor." }
];

window.CATEGORIES = [
  { key: "all", label: "Todos" },
  { key: "podcast", label: "Podcast & cortes" },
  { key: "color", label: "Color grading" },
  { key: "cine", label: "Cinematográfico" },
  { key: "motion", label: "Motion" },
  { key: "ia", label: "Edição com IA" },
  { key: "conteudo", label: "Conteúdo" }
];

window.CLIENTS = [
  { name: "Ads Cast", note: "Podcast de marketing e vendas", mark: "AC" },
  { name: "Fernando Quilici", note: "FQ Sales · consultoria comercial", mark: "FQ" },
  { name: "Marcos Machado", note: "Agência de marketing", mark: "MM" }
];

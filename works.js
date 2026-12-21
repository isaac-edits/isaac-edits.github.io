/*
  Lista de trabalhos do portfólio isaacEdits.
  Para adicionar um vídeo novo, copie uma linha e troque os dados:
    platform: "yt" (YouTube), "ig" (Instagram) ou "file" (vídeo hospedado no próprio site)
    id:       código do vídeo (youtube.com/watch?v=CODIGO, youtube.com/shorts/CODIGO ou instagram.com/reel/CODIGO)
    src:      só para "file": caminho do mp4 em video/ (ex.: "video/meu-video.mp4"); a capa vai em thumb
    title:    título que aparece no card
    format:   "h" (horizontal 16:9) ou "v" (vertical 9:16) — define em qual linha o vídeo aparece
    cat:      "podcast" | "color" | "cine" | "motion" | "ia" | "conteudo"
    ai:       true = aparece na seção "Edição com IA" (e não nas linhas de trabalhos)
    beauty:   true = aparece na seção "Criativos para o nicho de beleza" (e não nas linhas de trabalhos)
    client:   opcional; nome do cliente (selo no card)
    views:    opcional; ex.: "12,7 mil views"
    dur:      opcional; duração (ex.: "1h36")
    play:     opcional; "v" quando o vídeo horizontal foi postado em pé (o player abre em pé)
    role:     opcional; o que você fez no trabalho (aparece no card)
    featured: opcional; número = posição na faixa "Destaques"
    start:    opcional; segundo em que o vídeo do YouTube começa ao abrir (ex.: 754 = 12min34)
    thumb:    opcional; capa própria em img/ (obrigatória para Instagram e para vídeos horizontais postados em pé)
  A ordem da lista é a ordem no site.
*/
window.WORKS = [
  /* ---------- NICHO DE BELEZA (criativos e promo) ---------- */
  { platform: "file", id: "beleza-criativo-1", src: "video/beleza-criativo-1.mp4", thumb: "img/beleza-criativo-1.webp", format: "v", cat: "conteudo", beauty: true,
    client: "Cliente do nicho de estética", role: "Gancho, legendas e CTA", dur: "1min25",
    title: "Criativo de anúncio: prova de faturamento" },
  { platform: "file", id: "beleza-criativo-2", src: "video/beleza-criativo-2.mp4", thumb: "img/beleza-criativo-2.webp", format: "v", cat: "conteudo", beauty: true,
    client: "Cliente do nicho de estética", role: "Gancho, antes e depois e CTA", dur: "1min10",
    title: "Criativo de anúncio: antes e depois em 45 dias" },
  { platform: "file", id: "beleza-criativo-3", src: "video/beleza-criativo-3.mp4", thumb: "img/beleza-criativo-3.webp", format: "v", cat: "conteudo", beauty: true,
    client: "Cliente do nicho de estética", role: "Gancho com dado, motion e CTA", dur: "53s",
    title: "Criativo de anúncio: gancho com dado de mercado" },
  { platform: "file", id: "beleza-promo-site", src: "video/beleza-promo-site.mp4", thumb: "img/beleza-promo-site.webp", format: "h", cat: "motion", beauty: true,
    client: "Cliente do nicho de estética", role: "Motion, narração e música", dur: "44s",
    title: "Vídeo promo de site: escola de profissões de beleza" },

  /* ---------- CINEMA & SOUND DESIGN ---------- */
  { platform: "file", id: "curta-blender", src: "video/curta-blender.mp4", thumb: "img/curta-blender.webp", format: "h", cat: "cine",
    role: "Sound design", dur: "51s",
    title: "Curta 3D: Blender + Higgsfield" },

  /* ---------- EDIÇÃO COM IA ---------- */
  { platform: "file", id: "fernando-carro-ia", src: "video/fernando-carro-ia.mp4", thumb: "img/fernando-carro-ia.webp", format: "v", cat: "ia", ai: true,
    client: "Fernando Quilici", role: "Cena recriada com IA (Higgsfield)", dur: "15s",
    title: "Fernando entrando no carro: cena recriada com IA" },
  { platform: "ig", id: "DhGcVTUJUq_", format: "v", cat: "ia", ai: true, thumb: "img/ig-DhGcVTUJUq_.webp",
    role: "Blender + IA", title: "Rig no Blender → resultado com IA" },
  { platform: "file", id: "ia-cena-rio", src: "video/ia-cena-rio.mp4", thumb: "img/ia-cena-rio.webp", format: "v", cat: "ia", ai: true,
    title: "Cena cinematográfica gerada com IA" },
  { platform: "yt", id: "TMrApaIl_QQ", format: "h", play: "v", cat: "ia", ai: true, views: "1,2 mil views", thumb: "img/h-TMrApaIl_QQ.webp",
    title: "Quem está quieto está construindo" },
  { platform: "ig", id: "DfrorGUByVd", client: "Fernando Quilici", format: "v", cat: "ia", ai: true, thumb: "img/ia-DfrorGUByVd.webp",
    title: "Vídeo simples → produção profissional" },
  { platform: "ig", id: "Deu2MBvpY4q", client: "Fernando Quilici", format: "v", cat: "ia", ai: true, thumb: "img/ia-Deu2MBvpY4q.webp",
    title: "Recriando um vídeo de referência com Higgsfield" },
  { platform: "ig", id: "DgLw0skpJFW", client: "Fernando Quilici", format: "v", cat: "ia", ai: true, thumb: "img/ia-DgLw0skpJFW.webp",
    title: "Antes era no After Effects, agora é com IA" },
  { platform: "ig", id: "DfpEPFXh0RC", isClient: true, format: "v", cat: "ia", ai: true, thumb: "img/ia-DfpEPFXh0RC.webp",
    title: "Gravação comum → conteúdo profissional" },
  { platform: "ig", id: "DfOL0fwR6Ob", format: "v", cat: "ia", ai: true, thumb: "img/ia-DfOL0fwR6Ob.webp",
    title: "Motion graphic com Claude Codex" },

  /* ---------- HORIZONTAL 16:9 ---------- */
  { platform: "yt", id: "B3BwATqMN3o", featured: 1, format: "h", cat: "conteudo", client: "RBG Escuela", role: "Edição completa, motion e thumbnail", views: "1,5 mi views", dur: "11min",
    title: "Domina la magia del montaje" },
  { platform: "yt", id: "rV0e7IKzyqY", format: "h", cat: "conteudo", client: "RBG Escuela", role: "Edição completa, motion e thumbnail", views: "379 mil views", dur: "15min",
    title: "Mi única estrategia en Instagram" },
  { platform: "yt", id: "YYMR0km-U18", format: "h", cat: "conteudo", client: "RBG Escuela", role: "Edição completa, motion e thumbnail", views: "223 mil views", dur: "9min",
    title: "La edición ha cambiado: Claude + DaVinci" },
  { platform: "yt", id: "1o_Bca6Zk3M", featured: 3, format: "h", cat: "podcast", client: "Ads Cast", role: "Edição completa + thumbnail", views: "12,7 mil views", dur: "1h36",
    title: "Ads Cast #115 · O bastidor de uma agência jurídica de 600k/mês" },
  { platform: "yt", id: "MFCv9I1N280", format: "h", cat: "podcast", client: "Ads Cast", role: "Edição completa + thumbnail", views: "9,5 mil views", dur: "1h27",
    title: "Ads Cast #122 · Como escalar um SaaS até 1M em 12 meses" },
  { platform: "ig", id: "DeCkm9Dh_qw", featured: 5, format: "h", cat: "cine", views: "16 mil views", thumb: "img/ig-DeCkm9Dh_qw.webp",
    title: "Dia cinza em Florianópolis" },
  { platform: "yt", id: "sCNEhfjKPig", format: "h", cat: "podcast", client: "Ads Cast", role: "Edição completa + thumbnail", views: "4,5 mil views", dur: "32min",
    title: "Ads Cast #110 · Especial de Natal: erros, acertos e IA" },
  { platform: "ig", id: "DeMtgyBh6gs", format: "h", play: "v", cat: "cine", thumb: "img/h-DeMtgyBh6gs.webp",
    title: "Chuva urbana" },
  { platform: "yt", id: "J3o3l3aJdhg", format: "h", cat: "podcast", client: "Ads Cast", role: "Edição completa + thumbnail", views: "3 mil views", dur: "1h20",
    title: "Ads Cast #133 · Como crescer uma operação de R$ 15 milhões" },
  { platform: "yt", id: "DhiElVtkUko", format: "h", play: "v", cat: "conteudo", views: "1,7 mil views", thumb: "img/h-DhiElVtkUko.webp",
    title: "Kit básico de um videomaker em 2027" },
  { platform: "ig", id: "DeUPVwJpK_V", format: "h", cat: "cine", thumb: "img/ig-DeUPVwJpK_V.webp",
    title: "Sol e calor no meio do caos" },
  { platform: "yt", id: "BhHEkb77h1U", format: "h", cat: "podcast", client: "Ads Cast", role: "Edição completa + thumbnail", dur: "28min",
    title: "Ads Cast #154 · Black Friday 2026, API de WhatsApp e lives" },
  { platform: "yt", id: "q2Vk279zxCk", format: "h", cat: "podcast", client: "Ads Cast", role: "Edição completa + thumbnail", dur: "1h29",
    title: "Ads Cast #147 · Vídeo com IA para empresas sem cara de IA" },
  { platform: "yt", id: "kfKZ2vBefgU", format: "h", cat: "podcast", client: "Ads Cast", role: "Edição completa + thumbnail", dur: "1h27",
    title: "Ads Cast #146 · TikTok Shop: a live que vendeu mais que 1 mês de loja" },
  { platform: "yt", id: "IhzxZZf6j34", format: "h", cat: "conteudo", client: "Marcos Machado", dur: "11min",
    title: "Rotina de uma agência que vende +100 contratos em 1 mês" },
  { platform: "file", id: "intro-portfolio", src: "video/intro-portfolio.mp4", thumb: "img/intro-portfolio.webp", format: "h", cat: "motion", dur: "21s",
    role: "Motion estilo anúncio de SaaS + cena com IA",
    title: "Intro do portfólio isaacEdits" },
  { platform: "ig", id: "Dfrtg5atMBQ", format: "h", play: "v", cat: "conteudo", thumb: "img/h-Dfrtg5atMBQ.webp",
    title: "Sala de reunião virou estúdio" },

  { platform: "ig", id: "DgNTo5iRkQj", format: "h", play: "v", cat: "podcast", client: "Fernando Quilici", role: "Corte, legendas animadas, motion e cor", views: "4,7 mil views", thumb: "img/h-DgNTo5iRkQj.webp",
    title: "O aumento de R$ 50 que me fez pedir demissão" },

  /* ---------- VERTICAL 9:16 ---------- */
  { platform: "ig", id: "DewU3DBuoIR", featured: 2, format: "v", cat: "podcast", client: "Fernando Quilici", role: "Corte, legendas animadas, motion e cor", views: "34 mil views", thumb: "img/fq-DewU3DBuoIR.webp",
    title: "Como transformar 10 mil em 200 mil reais" },
  { platform: "ig", id: "DezP1fVpLjM", featured: 6, format: "v", cat: "podcast", client: "Fernando Quilici", role: "Corte, legendas animadas, motion e cor", views: "27,9 mil views", thumb: "img/fq-DezP1fVpLjM.webp",
    title: "O CRM não funciona na sua empresa?" },
  { platform: "ig", id: "DdxsZ_LByCi", format: "v", cat: "color", views: "1,1 mil views", thumb: "img/ig-DdxsZ_LByCi.webp",
    title: "Color grading no iPhone 14: antes e depois" },
  { platform: "ig", id: "DewrB6upSPd", format: "v", cat: "podcast", client: "Fernando Quilici", role: "Corte, legendas animadas, motion e cor", views: "3,5 mil views", thumb: "img/fq-DewrB6upSPd.webp",
    title: "O novo marketing e a velha propaganda da TV" },
  { platform: "yt", id: "aq-HKWGmHd0", format: "v", cat: "motion", views: "1,5 mil views",
    title: "Por que a animação prende em 3 segundos" },
  { platform: "ig", id: "Dejsl6Pu1l4", format: "v", cat: "podcast", client: "Fernando Quilici", role: "Corte, legendas animadas, motion e cor", views: "1,6 mil views", thumb: "img/fq-Dejsl6Pu1l4.webp",
    title: "O futuro chegou para mudar o mercado" },
  { platform: "yt", id: "oLM4ZCK8DPQ", format: "v", cat: "motion", views: "1,4 mil views",
    title: "Motion graphic: como eu fiz" },
  { platform: "ig", id: "De9--Qopadc", format: "v", cat: "podcast", client: "Fernando Quilici", role: "Corte, legendas animadas, motion e cor", views: "1,5 mil views", thumb: "img/fq-De9--Qopadc.webp",
    title: "O poder da venda emocional" },
  { platform: "ig", id: "Dceg8v2PV8y", format: "v", cat: "color", thumb: "img/ig-Dceg8v2PV8y.webp",
    title: "Color grading S-Log3 → LUT" },
  { platform: "yt", id: "n3Hrz2TFGFY", format: "v", cat: "conteudo", views: "1,2 mil views",
    title: "O segredo dos grandes editores" },
  { platform: "yt", id: "noUsr3CM41c", format: "v", cat: "color",
    title: "Mesma cena. Só mudei a cor." },
  { platform: "yt", id: "KmqRUFeFATU", format: "v", cat: "color",
    title: "O segredo do color grading" },
  { platform: "yt", id: "wXjTEe4OIqo", format: "v", cat: "motion",
    title: "Por que algumas marcas ficam na mente" },
  { platform: "yt", id: "5RkV49RMiZM", format: "v", cat: "motion",
    title: "O loop que faz todo mundo assistir de novo" },
  { platform: "yt", id: "FNMUgn_ERHA", format: "v", cat: "motion",
    title: "Ninguém para no seu vídeo?" },
  { platform: "yt", id: "LdXj0QNBGL8", format: "v", cat: "motion",
    title: "Marcas fortes não tentam agradar todo mundo" },
  { platform: "yt", id: "nehPR3px2UA", format: "v", cat: "motion",
    title: "Videomakers bem pagos vendem resultados" },
  { platform: "yt", id: "PkJFfM4jpIU", format: "v", cat: "motion",
    title: "O segredo por trás deste podcast viral" },
  { platform: "yt", id: "GvHIuZlS-7A", format: "v", cat: "motion",
    title: "O truque de Steve Jobs em 2007" },
  { platform: "yt", id: "n4JPgSCPhCk", format: "v", cat: "motion",
    title: "Esse efeito te dá tontura" },
  { platform: "yt", id: "3w0cUnXYbD0", format: "v", cat: "motion",
    title: "3 cortes de editor profissional" },
  { platform: "yt", id: "2nSqNIMCOII", format: "v", cat: "motion",
    title: "Câmera cara não salva seu vídeo" },
  { platform: "yt", id: "9HNCUGJtlLU", format: "v", cat: "motion",
    title: "Por que o cinema é 24 quadros?" },
  { platform: "yt", id: "zxbMzI0wggs", format: "v", cat: "motion",
    title: "Ele pulou do espaço. Ao vivo." },
  { platform: "yt", id: "G5NO7OUQVLc", format: "v", cat: "motion",
    title: "GTA 6 vs GTA 5: a diferença na pré-venda" },
  { platform: "yt", id: "4nu8trZlIPU", format: "v", cat: "motion",
    title: "Edição viral sem saber animação" },
  { platform: "yt", id: "Vldp4zzc69Y", format: "v", cat: "color",
    title: "Cores de cinema com uma Sony" }
];

window.CATEGORIES = [
  { key: "all", label: "Todos" },
  { key: "podcast", label: "Podcast & cortes" },
  { key: "color", label: "Color grading" },
  { key: "cine", label: "Cinematográfico" },
  { key: "motion", label: "Motion" },
  { key: "conteudo", label: "Conteúdo" }
];

window.CLIENTS = [
  { name: "RBG Escuela", note: "Escola de edição · YouTube", mark: "RBG" },
  { name: "Ads Cast", note: "Podcast de marketing e vendas", mark: "AC" },
  { name: "Fernando Quilici", note: "FQ Sales · consultoria comercial", mark: "FQ" },
  { name: "Marcos Machado", note: "Agência de marketing", mark: "MM" }
];

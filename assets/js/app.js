/* Renderiza os cartões com os dados cadastrados em produtos.js. */
(() => {
  const area = document.getElementById("products");
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
  if (!area || !Array.isArray(window.produtos || produtos)) return;

  const lista = window.produtos || produtos;
  area.replaceChildren();

  if (lista.length === 0) {
    const vazio = document.createElement("p");
    vazio.className = "empty-state";
    vazio.textContent = "Novos produtos serão adicionados em breve.";
    area.appendChild(vazio);
    return;
  }

  lista.forEach((produto, index) => {
    const card = document.createElement("a");
    card.className = "product-card";
    card.href = produto.link || "#";
    card.target = "_blank";
    card.rel = "noopener noreferrer";
    card.style.animationDelay = `${Math.min(index * 70, 500)}ms`;

    const imagem = document.createElement("img");
    imagem.className = "product-image";
    imagem.src = produto.imagem || "assets/imagens/produto-01.svg";
    imagem.alt = produto.alt || produto.nome || "Imagem do produto";
    imagem.loading = index < 2 ? "eager" : "lazy";
    imagem.decoding = "async";
    imagem.addEventListener("error", () => {
      imagem.src = "assets/imagens/produto-01.svg";
      imagem.alt = "Imagem ilustrativa Audio Center";
    }, { once: true });

    const info = document.createElement("div");
    info.className = "product-info";

    const selo = document.createElement("span");
    selo.className = "product-tag";
    selo.textContent = produto.selo || "Produto";

    const titulo = document.createElement("h3");
    titulo.className = "product-title";
    titulo.textContent = produto.nome || "Produto sem título";

    const descricao = document.createElement("p");
    descricao.className = "product-description";
    descricao.textContent = produto.descricao || "";

    const rodape = document.createElement("div");
    rodape.className = "product-bottom";

    const nota = document.createElement("span");
    nota.className = "product-note";
    nota.textContent = "Acesse o link para ver detalhes";

    const botao = document.createElement("span");
    botao.className = "buy-button";
    botao.append("VER PRODUTO ");
    const seta = document.createElement("b");
    seta.setAttribute("aria-hidden", "true");
    seta.textContent = "→";
    botao.appendChild(seta);

    rodape.append(nota, botao);
    info.append(selo, titulo, descricao, rodape);
    card.append(imagem, info);
    area.appendChild(card);
  });
})();

const container = document.querySelector('.lista-imoveis');

const html = imoveis.map(imovel => `
  <div class="card">
    <img src="${imovel.imagem}" alt="${imovel.titulo}">
    <h3>${imovel.titulo}</h3>
    <p>${imovel.preco}</p>
  </div>
`).join('');

container.innerHTML = html;
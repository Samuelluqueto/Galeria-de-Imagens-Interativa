const imagemGrande = document.querySelector('#imagem-grande');
const miniaturas = document.querySelectorAll('.miniatura');
const setaEsquerda = document.querySelector('#seta-esquerda');
const setaDireita = document.querySelector('#seta-direita');

let imagens = [
  'https://www.sabornamesa.com.br/media/k2/items/cache/e9c1f51a97744aa713c8967fc1a2c65b_XL.jpg',
  'https://aphrc.org/wp-content/uploads/2024/10/shutterstock_2476567037-scaled.jpg',
  'https://institucional.ifood.com.br/wp-content/uploads/2024/07/comidas-tipicas-coxinha.jpg',
  'https://cdn.sanity.io/images/0vv8moc6/ajmc/95ae94b6929d8af813dcc28387af844f6495d93c-6000x4000.jpg?fit=crop&auto=format',
  'https://s.yimg.com/ny/api/res/1.2/WCZROMMF6qHkW1K_S69ZHw--/YXBwaWQ9aGlnaGxhbmRlcjt3PTEyMDA7aD04MDA-/https://media.zenfs.com/en/ny_post_articles_869/2df914588eed7711ce522a8b3eb72e8d'
];

let imagemAtual = 0;

function atualizarImagem(index) {
  imagemGrande.src = imagens[index];
  imagemAtual = index;

  miniaturas.forEach((miniatura, i) => {
    if (i === index) {
      miniatura.classList.add('ativa');
    } else {
      miniatura.classList.remove('ativa');
    }
  });
}

function imagemAnterior() {
  imagemAtual = (imagemAtual === 0) ? imagens.length - 1 : imagemAtual - 1;
  atualizarImagem(imagemAtual);
}

function imagemSeguir() {
  imagemAtual = (imagemAtual === imagens.length - 1) ? 0 : imagemAtual + 1;
  atualizarImagem(imagemAtual);
}

miniaturas.forEach((miniatura, index) => {
  miniatura.addEventListener('click', () => {
    atualizarImagem(index);
  });
});

setaEsquerda.addEventListener('click', imagemAnterior);
setaDireita.addEventListener('click', imagemSeguir);

atualizarImagem(imagemAtual);
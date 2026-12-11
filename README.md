# Audio Center — Vitrine de produtos

Site estático responsivo para divulgar produtos e ofertas da **Audio Center**. Funciona em celulares, tablets, notebooks e computadores modernos.

## Como editar os produtos

Abra `assets/js/produtos.js` em qualquer editor de texto (por exemplo, Bloco de Notas ou VS Code).

Cada produto tem cinco campos:

```js
{
  nome: "Nome do produto",
  descricao: "Descrição que aparece abaixo do título.",
  imagem: "assets/imagens/meu-produto.jpg",
  link: "https://seu-link-de-venda.com",
  selo: "Oferta em destaque"
}
```

- **nome:** título do produto.
- **descricao:** texto que aparece abaixo do título.
- **imagem:** caminho e nome da imagem.
- **link:** endereço que será aberto quando o visitante clicar no cartão.
- **selo:** etiqueta pequena acima do título.

### Para adicionar um produto

1. Coloque a imagem em `assets/imagens/`.
2. Abra `assets/js/produtos.js`.
3. Copie um objeto de produto completo.
4. Cole dentro da lista `produtos`, separando os objetos por vírgula.
5. Troque nome, descrição, imagem, link e selo.
6. Salve e atualize o site.

**Importante:** mantenha as aspas e as vírgulas do JavaScript. O último produto da lista não precisa de vírgula depois da chave final.

## Como trocar as imagens

Você pode usar `.jpg`, `.jpeg`, `.png`, `.webp` ou `.svg`. Exemplo:

```js
imagem: "assets/imagens/alto-falante.webp",
```

O nome e o caminho precisam corresponder exatamente ao arquivo, inclusive maiúsculas e minúsculas. Prefira nomes simples, sem espaços ou acentos.

As imagens de demonstração `produto-01.svg` e `produto-02.svg` podem ser substituídas pelas suas. Se quiser manter os nomes, basta colocar suas imagens com esses mesmos nomes e extensões; se mudar o nome ou extensão, atualize o campo `imagem` no cadastro.

## Como personalizar as cores

Abra `assets/css/style.css` e altere as variáveis no início do arquivo, dentro de `:root`:

- `--bg`: fundo geral.
- `--panel`: fundo dos cartões.
- `--blue`: azul de destaque.
- `--cyan`: ciano dos botões e detalhes.
- `--white`: texto principal.
- `--muted`: textos secundários.

## Visualizar no computador

Dê dois cliques em `index.html` para abrir no navegador. Para testar no celular, publique no GitHub Pages ou use um servidor local.

## Publicar gratuitamente no GitHub Pages

1. Extraia o ZIP no computador.
2. Entre no GitHub e crie um repositório, por exemplo `audio-center`.
3. Envie todos os arquivos e pastas desta pasta para a raiz do repositório (não envie apenas o ZIP).
4. No repositório, abra **Settings → Pages**.
5. Em **Build and deployment**, selecione **Deploy from a branch**.
6. Escolha a branch `main` e a pasta `/ (root)`, depois salve.
7. Aguarde a publicação. O GitHub mostrará o endereço do site na própria tela de Pages.

## Estrutura do projeto

```text
audio-center/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── app.js
    │   └── produtos.js
    └── imagens/
        ├── favicon.svg
        ├── produto-01.svg
        └── produto-02.svg
```

## Observações

- O site não precisa de banco de dados nem de instalação.
- Os produtos são cadastrados localmente em `produtos.js`.
- Cada cartão inteiro é clicável e abre o link em uma nova aba.
- O layout se adapta a diferentes larguras de tela e respeita a preferência do dispositivo por movimento reduzido.

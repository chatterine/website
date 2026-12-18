# Como editar a seção Quadrinhos

Tudo é editável em arquivos de texto. Depois de salvar, é só dar `git push` (o GitHub Actions
roda `hugo --minify` e publica no Nekoweb) ou ver localmente com `hugo server -DF`.

## Onde fica cada coisa

| O que você quer mudar | Arquivo |
|---|---|
| Descrição do Mox, personagens, link do original, ordem da lista | `content/quadrinhos/mox/_index.md` |
| Um quadrinho (título, número, data, imagem, recadinho, link do original) | `content/quadrinhos/mox/001.md`, `002.md`, ... |
| Imagens (quadrinhos e personagens) | `static/images/quadrinhos/mox/` |
| Item "Quadrinhos > Mox" do menu (clicar em "Quadrinhos" abre o quadrinho mais recente) | `layouts/partials/header.html` e `layouts/partials/comic-latest.html` |
| Textos fixos ("Último quadrinho:", "Personagens", rótulos dos botões...) | `i18n/pt.toml` **e** `i18n/en.toml` (seção "Quadrinhos", no fim) |
| Cores e aparência (botões, tabela, personagens) | `static/styles/quadrinhos.css` |
| Estrutura da página principal do quadrinho | `layouts/webcomic/list.html` |
| Estrutura da página de um quadrinho | `layouts/webcomic/single.html` |
| Os botões `<<  <  Info  >  >>` | `layouts/partials/comic-nav.html` |
| Página `/quadrinhos/` (lista de quadrinhos) | `layouts/quadrinhos/list.html` |

## Descrição e personagens (página do Mox)

Abra `content/quadrinhos/mox/_index.md`:

- O texto **depois do segundo `---`** é a descrição (Markdown). Apague a linha de exemplo e escreva a sua.
- Os personagens ficam em `characters:` no topo. Cada um é um bloco começando com `- name:`.
  Para mais um personagem, copie um bloco inteiro e cole embaixo.
  Campos: `name`, `image`, `role`, `age`, `species`, `description` e `extra` (campos livres com `label` e `value`).
  Campo vazio (`""`) não aparece na página.

## Adicionar um quadrinho novo

1. Coloque a imagem em `static/images/quadrinhos/mox/` (ex.: `004.png`).
2. Crie o arquivo: `hugo new quadrinhos/mox/004.md` (ou copie o `003.md` e renomeie).
3. Preencha: `title`, `number` (define a ordem, o "anterior"/"próximo" e o "último quadrinho"),
   `date`, `image`, `original_url` e o recadinho (texto abaixo do segundo `---`).

O link "Último quadrinho" e a lista com datas na página do Mox atualizam sozinhos.
Os botões `<<  <  Info  >  >>` (o "Info" leva à página do Mox) se ajustam sozinhos (no primeiro quadrinho `<<` e `<` ficam apagados;
no último, `>` e `>>`).

> Se a data for no futuro, o Hugo não publica o quadrinho até esse dia (a não ser com `-F`).
> Se esquecer o `number`, o quadrinho vai para o começo da lista.

## Apagar os exemplos

Apague `content/quadrinhos/mox/001.md`, `002.md` e `003.md` (são só de exemplo).

## Adicionar outro quadrinho além do Mox

1. Copie a pasta `content/quadrinhos/mox/` para `content/quadrinhos/NOME/` e edite o `_index.md` e os quadrinhos.
2. Crie `static/images/quadrinhos/NOME/` para as imagens.
3. Em `layouts/partials/header.html`, copie a linha `<li><a href=...>Mox</a></li>` do menu Quadrinhos
   e troque o endereço (`quadrinhos/NOME/`) e o nome.

## Tabela na página de Projetos

No fim da página Projetos aparece a tabela "Quadrinhos" (um quadrinho por linha). Ela usa o `title` e o
`original_title` do `_index.md` de cada quadrinho. Estrutura em `layouts/projects/list.html`.

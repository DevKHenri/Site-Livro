# Biblioteca

## Tema

Leitura e armazenamento de livros

## Integrantes

- João Gabriel dos Santos
- Joaquim José Pereira Neto
- Kleber Henrique Alves dos Santos

## Descrição

Simular uma biblioteca digital, permitindo ler obras, ler sinopses, conhecer autores e criar listas pessoais de favoritos e leituras atuais

## Páginas

- `index.html`: apresentação geral sobre livros e literatura
- `biblioteca.html`: mostra uma lista de livros que podem ser acessados ou favoritados, com capa e sinopse
- `autores.html`: apresenta os autores dos livros e uma pequena explicação sobre eles
- `bookmark.html`: mostra apenas os livros favoritados pelo usuário
- `continuar.html`: mostra livros acessados anteriormente, para o usuário continuar sua leitura

## Arquivos adicionais
- `FoglihtenNo07.otf`
- `style.css`
- `script.js`
- Pasta `Imagens/` anexada junto dos arquivos do projeto

## Instruções para o projeto

Para executar o projeto, baixe todos os arquivos mantendo a estrutura de pastas e abra o arquivo `index.html`. As interações principais estão na página `biblioteca.html` (favoritar livros, abrir sinopses e iniciar leitura), com reflexo dinâmico nas páginas `bookmark.html` e `continuar.html`, podendo ser acessadas pelo menu na parte superior da página.

## Divisão de tarefas

- João Gabriel: Fez as páginas `autores.html`, `bookmark.html` e contribuiu com o JS
- Joaquim José: Fez as páginas `bookmark.html`, `continuar.html`, contribuiu no CSS e JS
- Kleber Henrique: Fez as páginas `index.html`, `biblioteca.html` e grande parte do CSS

**Mudanças dessa etapa:** focamos a base do HTML e CSS em uma só pessoa, Kleber Henrique, e o JS nos outros dois integrantes, que alteravam o CSS e criavam HTML de acordo com o necessário para o JS.

Foram reutilizados apenas conceitos e colorações de etapas anteriores, visto que os projetos eram muito distintos, já que o último foi sobre músicas.

## Uso do Flexbox, float/clear e posicionamento absoluto/relativo, indicando arquivos e seletores

**Flexbox (`style.css`):**
- `body`: organiza a estrutura principal em coluna (`flex-direction: column`).
- `header`: alinha o logotipo e os links de navegação (`align-items: center; gap: 30px`).
- `.card`: estrutura internamente cada cartão de livro/autor em coluna (`flex-direction: column; gap: 10px`).
- `.biblioteca` e `.autores`: distribuem os cartões em grade flexível com quebra de linha (`flex-wrap: wrap; justify-content: center`).

**Posicionamento Relativo/Absoluto (`style.css`):**
- `.capa` (`position: relative`) e `.capa .fav-btn` (`position: absolute; bottom: 10px; right: 25px`): posicionam o botão de estrela sobre o canto inferior direito da capa do livro.
- `.oculto` (`position: absolute`): esconde elementos visualmente mantendo a acessibilidade.

Não houve uso de `float`/`clear`, pois conseguimos resolver todos os problemas usando `position`, Flexbox e CSS Grid.

## Descrição de interações

**Favoritar / Desfavoritar Livro (`biblioteca.html` e `bookmark.html`):**
- **Controle:** Botão com ícone de estrela (`.fav-btn`).
- **Evento:** `click` (delegado no `document`).
- **Funções:** `atualizarEstrela()`, `lerFavoritos()`, `salvarFavoritos()` e `carregarFavoritos()`.
- **Alvo:** O cartão do livro (`.card`) e a imagem da estrela (`.fav-img`).
- **Propriedades alteradas:** Adiciona/remove a classe `.fav` no `.card` (alterando `background-color` e `border-radius`), troca o atributo `src` da `.fav-img` e atualiza os atributos `aria-label` e `aria-pressed`. Salva os dados no `localStorage` (`projeto4b_livros_favoritos`).

**Adicionar e Remover de "Leituras Atuais" (`biblioteca.html` e `continuar.html`):**
- **Controle:** Link da capa/título do livro (`.card a`) para adicionar; botão "Remover da lista" (`.remover-btn`) para excluir.
- **Evento:** `click`.
- **Funções:** `lerLeituraAtual()`, `salvarLeituraAtual()`, `carregarLeituraAtual()` e `removerLeituraAtual()`.
- **Alvo:** Cartão do livro (`.card`) e lista `#continuar-lendo`.
- **Propriedades alteradas:** Adiciona a classe `.leitura-atual` e o atributo `data-tag="leitura-atual"`, salvando no `localStorage` (`projeto4b_leitura_atual`). Na página `continuar.html`, cria dinamicamente o botão `.remover-btn` e remove o elemento do DOM ao clicar.

**Abrir/Fechar Sinopse ou Biografia (`biblioteca.html` e `autores.html`):**
- **Controle:** Links âncora de "Sinopse" ou "Biografia" (`.ancora`).
- **Evento:** `click`.
- **Função:** Listener anônimo no `document`.
- **Alvo:** Elemento `<details>` correspondente ao ID do `href`.
- **Propriedades alteradas:** Remove o atributo `open` de todos os `<details>` abertos e alterna o atributo `open` no alvo clicado.

## Valores iniciais e de destaque usados no componente interativo

- **Estado inicial (não favoritado):** Fundo do `.card` transparente (herda `#E6DDC5` do `body`), ícone `Imagens/estrelabranca.png`, `aria-pressed="false"`. Nas páginas de listas vazias (`bookmark.html` e `continuar.html`), os parágrafos `.sem-favoritos` e `.sem-leitura` iniciam visíveis.
- **Estado de destaque (favoritado / `.card.fav`):** Fundo alterado para `rgba(167, 136, 0, 0.5)`, bordas arredondadas com `border-radius: 15px`, ícone alterado para `Imagens/estrelaamarela.png` e `aria-pressed="true"`. No foco de teclado (`.fav-btn:focus-visible`), aplica-se `outline: 2px solid #a78800`.

## Registro dos testes de interação e larguras de janela

Não há muitos registros de erros, devido aos testes serem corrigidos continuamente enquanto fazíamos o código funcionar:

- **Testes de interação:** Testamos favoritar/desfavoritar livros na `biblioteca.html` e recarregar a `bookmark.html` para confirmar o salvamento no `localStorage`; clicar nos livros para enviá-los à `continuar.html` e removê-los pelo botão `.remover-btn`; e abrir/fechar múltiplas sinopses (`<details>`).
- **Testes nas duas larguras de janela:**
  - **Desktop (`1366px`):** Os cartões organizam-se em múltiplas colunas centralizadas na tela.
  - **Mobile (`375px`):** Os cartões reorganizam-se em uma coluna única sem quebrar o layout.
- **Dificuldades e correções:**
  - *Resposta dos botões:* Ajustamos a delegação de eventos no `script.js` para filtrar cliques entre a estrela (`.fav-btn`), as âncoras (`.ancora`) e os links dos livros.
  - *Posicionamento da estrela:* Resolvido aplicando `position: relative` na `.capa` e `position: absolute` (`bottom: 10px; right: 25px`) no `.fav-btn`.
  - *Crescimento do contêiner flexível:* Corrigido usando `flex-wrap: wrap` e `justify-content: center` nas classes `.biblioteca` e `.autores` para adaptar os cartões de acordo com a largura da tela utilizada.

## Uso de IA

Houve uso de IA para perguntas sobre como melhorar o código, perguntas sobre erros que não conseguiamos resolver e principalmente para a criação dessa pasta README.md, onde foi pedido um modélo pronto para a IA, e após isso, também um pequeno relatório das funçoes utilizadas, além de pedido para formalizar o texto e deixa-lo com uma astética melhor 
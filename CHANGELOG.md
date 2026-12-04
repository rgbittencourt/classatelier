# Histórico de versões

Este repositório tem o ClassAtelier. O ClassAcervo, que morava aqui na pasta `acervo/`, tem repositório próprio desde 29/10/2026 ([rgbittencourt/classacervo](https://github.com/rgbittencourt/classacervo)); o histórico dele está lá. Cada aplicativo tem a própria versão, em [Versionamento Semântico](https://semver.org/lang/pt-BR/) (MAIOR.MENOR.CORREÇÃO): **MAIOR** quebra o que já existia, **MENOR** traz recurso novo sem quebrar nada, **CORREÇÃO** é conserto sem recurso novo.

| Aplicativo | Versão atual | Onde o número aparece |
|---|---|---|
| ClassAtelier | **1.40.1** | canto da paleta de blocos (ao lado do nome) e `window.CLASSATELIER_VERSION`, definido em `boot.js` |
| ClassAcervo | **1.5.0** | repositório próprio: [`rgbittencourt/classacervo`](https://github.com/rgbittencourt/classacervo) |

Ao mudar a versão do ClassAtelier, altere os dois lugares e a data abaixo.

## ClassAtelier

### 1.40.1 · 04/12/2026 · validação de licença visível e padronizada

- A abertura do ClassAcervo agora mantém “Validando seu acesso…” visível por pelo menos 900 ms, mesmo quando o ClassClavis responde imediatamente.
- A tela de transição ganhou apresentação completa, indicador de progresso e a marca do aplicativo de destino sem depender de caminho relativo.

### 1.40.0 · 04/12/2026 · atalho licenciado para o ClassAcervo

- Os três atalhos do editor para o ClassAcervo agora pedem ao ClassClavis uma autorização específica para o destino.
- Com licença ativa, aparece “Validando seu acesso…” e o ClassAcervo abre diretamente, sem voltar ao ClassAtrium.
- Sem licença do ClassAcervo, a nova aba é fechada e o editor explica qual autorização está faltando.

### 1.39.1 · 04/12/2026 · marca visível durante a validação

- Corrige o caminho da marca do ClassAtelier na tela “Validando seu acesso…”, que aparecia como imagem quebrada.

### 1.39.0 · 04/12/2026 · acesso licenciado pelo ClassClavis

- A abertura do editor passa a mostrar **“Validando seu acesso…”** enquanto o ClassClavis confirma a identidade e a licença recebidas pelo ClassAtrium.
- O editor abre normalmente após a confirmação. Quando a licença não existe, foi encerrada ou o endereço foi aberto diretamente, aparece uma portaria explicando que o acesso deve começar no ClassAtrium.
- Conhecer ou copiar o endereço do ClassAtelier não concede acesso ao editor.
- A concessão de transição, válida por cinco minutos, é apagada do endereço imediatamente e trocada por uma sessão própria do aplicativo. Para usuários licenciados, essa sessão fica somente na aba e dura no máximo oito horas; a licença continua sendo revalidada. Para o único proprietário global, a sessão é permanente e fica preservada neste navegador.
- As chamadas do ClassAtelier às operações protegidas do ClassAuthor passam a transportar a sessão confirmada pelo ClassClavis, preparando a retirada da compatibilidade temporária anterior.

### 1.38.2 · 02/12/2026 · rodapé integrado ao Ecossistema Class

- Mantidas integralmente as dimensões, a tipografia, as cores, os logos e os divisores da barra inferior do ClassAtelier.
- O último bloco passa a identificar a integração do ClassAtelier ao Ecossistema Digital de Aprendizagem Class e inclui o link oficial do repositório no GitHub.

### 1.38.1 · 30/11/2026 · acesso permanente aos Dados da aula

- Novo botão **“Dados da aula”** na barra inferior, ao lado de **“Visualizar impressão”**.
- O botão encerra a prévia de impressão, desmarca o bloco atual, abre o painel direito e mostra diretamente os dados gerais, inclusive a opção do ClassNotlibro.

### 1.38.0 · 30/11/2026 · ClassNotlibro habilitado por aula

- Nova opção **“Habilitar ClassNotlibro nesta aula”** nos dados da aula.
- A escolha fica salva no projeto da aula e acompanha a exportação, sem alterar a versão convencional.
- Pacotes de curso passam a gerar `classpuente.json`, permitindo que o ClassPuente reconheça automaticamente quais aulas devem receber a camada de anotações.

### 1.37.0 · 26/11/2026 · Montar o curso: ordem já publicada e numeração pela ordem do curso

- **Começa na ordem já publicada.** Em «Publicar no GitHub», com conta, repositório, pasta e token preenchidos, o ClassAtelier lê a página do curso que já está no GitHub e põe a lista nessa ordem; aulas novas ficam no fim. Assim, publicar de novo não troca o conteúdo de `aula-02.html` e `aula-03.html` sem querer.
- **Aviso de endereço que muda.** Se a ordem escolhida faz alguma aula mudar de `aula-NN.html`, aparece a lista «aula-02.html → aula-03.html…» com o botão «Voltar à ordem publicada»; ao publicar assim mesmo, o ClassAtelier pede confirmação (os links já colados no Moodle passam a abrir outra aula).
- **Numerar as aulas pela ordem do curso (1, 2, 3…).** Grava o número da posição em cada aula (`meta.weekNumber` e o rótulo «Aula N»/«Semana N»), no pacote e na Biblioteca. Vem marcado sozinho quando há números repetidos ou faltando, o que acontece quando o curso junta conjuntos de aulas gerados separadamente no ClassAuthor. Cada linha mostra «Aula 1 → 3».
- **Atualizar também as referências no texto.** Com a numeração ligada, os trechos como «na Aula 1», «AULA 2» ou «Aulas 1 e 2» passam a citar o número novo, dentro de cada conjunto de aulas (mesmo nome de curso no ClassAuthor). «ver os trechos» mostra cada troca antes de publicar; só troca com maiúscula («nesta aula 2 exemplos» fica como está) e não mexe em links, ids nem imagens.
- **Publicar no GitHub tira os projetos com o número antigo.** Ao publicar, um `projetos/Aula01-titulo…` que virou `Aula03-titulo…` sai do repositório, em vez de ficar duplicado.

### 1.36.2 · 15/11/2026 · «Termos e links» encontra mais links e desmarcar o termo funciona

- Passou a listar também vídeos embutidos no texto, endereços de imagem, endereços sem «https://» (www…, domínios como youtu.be/… ou gov.br) e DOIs (10.xxxx/…); ao abrir, o ClassAtelier completa o endereço.
- **Desmarcar termo:** «Limpar marcas» sobre um termo agora tira a marca inteira (antes sobrava o balão de definição escondido no texto e o termo continuava listado). O item do Glossário criado pelo botão «termo» sai junto; itens que já existiam no glossário ficam, com um aviso.

### 1.36.1 · 15/11/2026 · «Termos e links» que funciona e quebra de página arrastável para qualquer lugar

- **Termos e links:** a janela agora varre a aula inteira. Em **Glossário** lista os termos do acordeão «Glossário…» da aula e os termos marcados no texto; em **Links** lista os links do texto, os endereços de Materiais extras, Referências, Vídeos e URLs soltas. Cada item mostra onde está, pode ser editado, removido e tem «Ir ao bloco»; os links abrem em outra aba para conferir. Termos do glossário mostram quantas vezes aparecem no texto (ou «não aparece no texto»). Há filtro de busca e **«＋ Adicionar termo»**, que cria o item no acordeão (ou o glossário, se a aula não tiver).
- **Marcar termo (botão «termo»):** o termo marcado no texto agora entra também no acordeão do Glossário da aula, sem duplicar; se a aula não tiver glossário, um aviso explica como criar.
- **Quebra de página:** em «Visualizar impressão» o marcador pode ser solto em qualquer lugar: no vão entre blocos, no branco do pé da página e antes de blocos da raiz (como a síntese).

### 1.36.0 · 15/11/2026 · Visualizar impressão fiel ao PDF (margens e largura da folha)

- **Margens:** o PDF deixa 15 mm de respiro no alto e no pé de cada página dentro de uma faixa de conteúdo. A prévia não reservava esse espaço: o texto ia até a borda da folha e as páginas não batiam com o PDF. Agora a prévia reserva as mesmas margens e pagina como o PDF.
- **Largura da folha:** a prévia agora é desenhada numa moldura com a largura exata da folha A4 (210 mm). Antes ela usava a largura da janela do editor, e tudo o que depende da largura (título da abertura, tamanhos de fonte, grades) saía maior que no PDF.
- **Quebra manual:** a margem que o PDF mantém depois de uma quebra sua passou a ser contada, como no papel.
- Em testes com 15 aulas geradas (parágrafos de tamanhos variados, com e sem quebras), a prévia e o PDF gerado ficaram com o mesmo número de páginas e quase sempre com os mesmos parágrafos em cada página; nos casos de borda, um parágrafo pode cair na página vizinha.

### 1.35.2 · 14/11/2026 · «Juntar parágrafos» no lugar certo

- No painel do Parágrafo, **«Juntar parágrafos»** passou para logo depois da cor da capitular e antes de «Equação no meio do texto».

### 1.35.1 · 14/11/2026 · Barra superior mais enxuta

- Saiu o botão **</>** da barra superior: ele repetia o que já existia na paleta e no painel do Parágrafo («Inserir bloco de código no cursor»).
- Na paleta, o **duplo clique em «Código»** passou a inserir **no cursor** (divide o parágrafo ali), logo depois do bloco selecionado ou, sem seleção, no fim da aula, como já fazia o botão que saiu. Arrastar o item continua colocando o bloco onde você soltar.

### 1.35.0 · 14/11/2026 · Folhas A4 na Visualizar impressão

- Na **Visualizar impressão**, novo seletor **«Aula corrida | Folhas A4»** (a escolha fica salva; o padrão é Folhas A4). Em **Folhas A4** cada página é uma folha separada: o papel em branco que sobra no fim dela fica à mostra, há uma faixa cinza entre as folhas («fim da página 1 · começa a página 2») e o número da página aparece no canto. Ao arrastar uma quebra azul, o texto sobe ou desce entre as folhas.
- Criar («＋ Quebra de página aqui»), mover (alça) e tirar (✕) quebras funcionam nos dois modos. A quebra sua mantém a margem que o PDF real mantém depois dela.
- Num teste, as páginas das Folhas A4 e as do PDF gerado foram as mesmas, com os mesmos parágrafos começando cada uma.

### 1.34.0 · 14/11/2026 · Juntar parágrafos

- No painel do **Parágrafo**, novo campo **Juntar parágrafos**: «Juntar com o parágrafo de cima» e «Juntar com o parágrafo de baixo». Os dois blocos viram um só, sem o espaço grande que ficava entre eles. Se a separação (por «Quebrar parágrafo aqui») tinha cortado uma frase ao meio, ela volta inteira; senão, os parágrafos ficam um sobre o outro, com o espaçamento normal de texto. Ctrl+Z desfaz. Só vale para dois parágrafos colados (sem outro bloco no meio).

### 1.33.0 · 14/11/2026 · Visualizar impressão (folhas A4) e Apresentar por «Título de seção»

- **Visualizar impressão** (novo botão na **barra de baixo**, também no modo Visualizar): mostra a aula corrida na largura de uma folha A4, com **linhas pontilhadas** onde cada página termina. **Cinza** = fim automático da página; **azul** = quebra de página sua. Nada é impresso aqui.
- **Mexer nas quebras direto na tela:** arraste a alça da linha azul (a quebra cai no começo da linha de texto mais próxima e, no meio de um parágrafo, divide-o ali); passe o mouse no texto e clique em «＋ Quebra de página aqui»; o ✕ tira a quebra e, se ela tinha dividido um parágrafo, os dois pedaços voltam a ser um só. Ctrl+Z desfaz. No modo Editar, o painel da direita lista as quebras. Dentro de colunas, sanfonas e linhas do tempo a quebra é recusada com aviso.
- As páginas são calculadas com as regras da impressão (parágrafos, figuras e tabelas não se partem; título não fica sozinho no fim). Num teste, a prévia previu as mesmas 5 páginas do PDF gerado, com os mesmos parágrafos no começo de cada uma.
- **Exportar:** «Imprimir PDF…» passou a se chamar **«Gerar arquivo PDF…»** (abre a janela de impressão para salvar o arquivo); a prévia fica em «Visualizar impressão».
- **Apresentar:** além de uma tela por seção, **cada «Título de seção» abre um slide novo** dentro da seção, levando o que vem depois dele. O que vem antes do primeiro título é o primeiro slide da seção; seções sem títulos continuam inteiras. O índice (tecla I) mostra os slides de título com recuo, e os textos dizem «slide» em vez de «seção».
- Internamente: `print-view.jsx` (novo), `data-pv-bid`/`data-pv-break` nos blocos da prévia, `LessonRenderer` aceita `pdf`.

### 1.32.0 · 14/11/2026 · Imagens redimensionáveis e quebra de página no cursor

- **Tamanho da imagem:** no painel do bloco Imagem, **Tamanho na aula** (Pequena, Média, Grande, Largura total) com controle deslizante de 20% a 100%; também dá para **arrastar as alças** da imagem na própria página (mostra a % ao vivo e «gruda» em valores redondos). A imagem fica **sempre centralizada**, na aula, no Visualizar, no HTML exportado e no PDF. Desfazer (Ctrl+Z) funciona.
- **Peso do arquivo:** novo cartão **Arquivo** no painel mostra as dimensões e o peso e permite **Reduzir** (1600, 1200 ou 800 px no lado maior) ou **Só otimizar**. Imagens grandes do ClassAuthor, ChatGPT ou Napkin caem de vários MB para poucas centenas de KB. Mantém PNG só quando há transparência; GIF, SVG e imagens de endereço externo não são reduzidos.
- **Quebra de página (PDF) no cursor:** clique no ponto do texto e dê dois cliques em «Quebra de página (PDF)» na paleta (ou use o botão **Quebra de página (PDF) aqui** no painel do parágrafo). O parágrafo se divide ali e o PDF muda de página exatamente naquele ponto. Sem cursor no texto, insere depois do bloco selecionado. Dentro de colunas, sanfonas e linhas do tempo a quebra é recusada com aviso.

### 1.31.1 · 14/11/2026 · Faixa de créditos mais grossa e nome corrigido

- A **faixa de créditos** de baixo ficou um pouco mais grossa (de 30 para **38 px**), com letra e logotipos maiores. A barra de baixo dos arquivos e as demais colunas se ajustam sozinhas.
- O nome passou a ser **«Profs. Rogério Bittencourt & Luís Lindner»** (sem o «G.»), no ClassAtelier, no ClassAuthor, no ClassAcervo (rodapé e índice gerado) e no Manual.

### 1.31.0 · 14/11/2026 · Botões reorganizados: barra de baixo e revisão na esquerda

- **Barra de cima mais leve:** ficam desfazer, `</>`, lixeira, Acessibilidade (com o contador), Editar/Visualizar, Apresentar, Slides e, **juntos no canto**, **Importar** e **Exportar**. O Importar mantém o nome mesmo com a barra estreita. O menu «⋯» deixou de existir.
- **Barra de baixo (nova)**, no centro, visível também no modo Visualizar: **Biblioteca, Abrir, Salvar, Pasta e Histórico**. A janela da Pasta abre para cima.
- **Menu da esquerda:** **Termos e links** e **Ortografia** passam para lá, logo abaixo de Manual e Acervo.
- **Imprimir PDF** agora está dentro do menu **Exportar**.
- **Correção no Visualizar:** o botão redondo do sumário da aula (círculo escuro) ficava por cima do **Exportar**; agora fica logo abaixo da barra.
- Com a janela estreita e o painel da direita aberto, **Importar e Exportar nunca saem da tela**: os demais ícones da barra rolam.
- Nenhuma função mudou, só o lugar dos botões. Os identificadores `data-act` continuam os mesmos.

### 1.30.1 · 14/11/2026 · Importação do Moodle mais completa

- **Entrada:** além do HTML do editor, vale **copiar o corpo da aula na tela** e colar (usa o HTML da área de transferência); **texto simples** é aceito, com aviso na prévia de que vieram só texto, sem imagens, tabelas e links. Campo opcional **URL original**: completa links relativos (`/mod/page/view.php?id=9`) e registra a origem da aula (`meta.importedFrom`). Sem a URL, o link fica como texto e a revisão avisa.
- **Prévia melhor:** blocos **na ordem da origem**, cada um com caixa para marcar/desmarcar; lista **«Precisa de você»** com o **trecho** de cada pendência («em «Ondas»»); ajustes automáticos numa lista recolhida; título editável; cancelar não cria nada e não altera as aulas existentes.
- **Imagens com estado:** *Importada*, *Só referenciada* (endereço público externo) e *Precisa reenviar* (arquivo do curso de origem), com o botão **Substituir arquivo** na própria prévia. Legenda e texto alternativo ficam separados e preservados.
- **Conversões novas:** fórmula desenhada como imagem pelo Moodle (código LaTeX no texto alternativo) vira **Equação** ou fórmula na linha; sem código, fica a imagem com aviso para recriar. Tabela com **células mescladas** é achatada com aviso. Cartões recolhíveis do Bootstrap viram **Accordion**; abas e carrosséis importam o texto e avisam. Vídeo, áudio e H5P hospedados no Moodle viram **link** (com URL utilizável) marcado para revisão.
- **Links e anexos do curso** ficam no texto, com título e URL, e a revisão avisa que pertencem ao curso de origem. Links `#âncora` viram texto (os títulos não têm âncoras).
- **Biblioteca:** botão «Importar do Moodle» ao lado de «+ Nova aula»; o botão Importar da barra aparece em qualquer largura.
- `tests/importar.test.js` passa a ter 162 verificações; teste de ponta a ponta no navegador cobre colar formatado e simples, URL base, cancelar, trocar imagem, recuos do código, fórmula, salvar, reabrir e exportar. Ainda **não** testado contra um Moodle real nem com perfil de estudante.

### 1.30.0 · 14/11/2026 · Importar uma aula do Moodle

- **Botão Importar** na barra (ao lado de Biblioteca; também em **⋯ → Importar do Moodle…**). Não dá para importar só pelo endereço da aula (o Moodle exige login e o navegador não deixa um site ler a página de outro), então são dois caminhos, que terminam na mesma tela de revisão.
- **Colar HTML:** código-fonte do editor do Moodle ou conteúdo copiado da página. Vira blocos: títulos (cada H1/H2 abre um tópico), parágrafos com negrito, itálico, links e listas, imagens com legenda, tabelas, citações, código, caixas de alerta (Atenção/Destaque), seções recolhíveis (Accordion), vídeos do YouTube (incorporados ou link sozinho) e outros incorporados (Conteúdo externo). Fórmulas `\(…\)` viram fórmula na linha; `$$…$$` e `\[…\]` sozinhas viram o bloco Equação. HTML exportado pelo próprio ClassAtelier (com `aula-lesson`) volta inteiro.
- **Backup do Moodle (.mbz):** lido no navegador (ZIP, ou .tar.gz). Mostra as seções e atividades para marcar; importa páginas, rótulos, resumos de seção, livros (um título por capítulo, na ordem), links (URL) e arquivos de imagem, **com as imagens do backup** (reduzidas a 1600 px). Fóruns, tarefas, questionários, H5P e outros tipos aparecem em cinza e ficam de fora.
- **Revisão antes de importar:** contagem de blocos por tipo, lista do que ficou de fora ou precisa de você (imagem do Moodle que não veio, H5P, vídeo ou áudio hospedado no Moodle, anexo, link interno), título editável e destino: **aula nova** (com abertura; a atual vai para a Biblioteca) ou **no fim da aula aberta** (antes da síntese e das referências; dá para desfazer).
- Imagens guardadas só no Moodle não passam pelo HTML colado: o bloco de imagem é criado vazio, com a legenda, e o painel Acessibilidade o aponta.
- Segurança: o HTML de entrada é reescrito; scripts, estilos e atributos (`style`, `class`, `on…`) são descartados, só passam formatação básica e links http(s).
- Arquivos novos: `importar.js` (conversão e leitura do .mbz, testável no node), `importar-ui.jsx` (janela) e `tests/importar.test.js` (101 verificações, com um backup .mbz sintético). `index.html`/`boot.js` carregam os dois; a janela usa o JSZip que já vinha para os pacotes.

### 1.29.0 · 14/11/2026 · Fórmula na linha e paleta de letras gregas e símbolos

- **Fórmula na linha:** uma fórmula pequena **no meio da frase**, sem linha própria e sem número. Três jeitos de criar: digitar `$\sigma_{idade>18}$` (vira fórmula ao digitar o segundo `$`), selecionar um trecho como `x^2` e usar **fx** na barra de seleção, ou **Inserir fórmula na linha** no painel do Parágrafo. Clique na fórmula para editar (campo LaTeX, prévia ao vivo, **Excluir** e **Virar texto**). Ctrl+Z e Ctrl+Y valem logo após criar. Fica guardada no HTML do parágrafo (já desenhada), então sai igual no Visualizar, na aula exportada, no PDF e no Moodle; a exportação passa a carregar o CSS do KaTeX quando há fórmula na linha. Aceita palavras acentuadas, aspas simples e espaços em índices, como o bloco Equação. O texto corrido, os slides e a Acessibilidade leem a fórmula como `$…$`.
- **Botão Ω** na barra de seleção do texto (e **Letras gregas e símbolos** no painel do Parágrafo): paleta com gregas minúsculas e maiúsculas, operadores, setas, lógica e conjuntos e outros, com busca por nome (*sigma*, *pertence*…). O símbolo entra como caractere comum (σ, ≤, ∈, →), no cursor ou no lugar do trecho selecionado. A mesma paleta existe dentro da janela de edição da fórmula.

### 1.28.1 · 14/11/2026 · Botão «Ortografia» na barra

- O corretor ortográfico só era alcançável pelo menu **⋯**, que a barra esconde quando há largura de sobra (aparecem os botões soltos). Agora há o botão **Ortografia** na própria barra, ao lado de **Termos e links** (e continua no menu ⋯ nas telas estreitas). A janela do corretor passou a abrir também com a barra larga.

### 1.28.0 · 14/11/2026 · Corretor ortográfico próprio

- **Corretor do ClassAtelier**, só no modo **Editar**: marca as palavras fora do dicionário com **pontilhado vermelho** (o sublinhado contínuo continua sendo do sublinhado/Rabisco). A marcação usa o realce do navegador, **sem criar nenhum elemento no texto**: o conteúdo da aula não muda, o Visualizar e a aula exportada não têm nada disso.
- **Idioma à escolha:** Português (Brasil) por padrão, English (US) ou Desligado, em **⋯ Mais ações → Corretor ortográfico**. Dicionários Hunspell (LibreOffice VERO e SCOWL) em `vendor/dict/`, carregados só quando usados e com motor próprio (`corretor-motor.js`), que abre o pt-BR em cerca de 0,3 s. Funciona também com o arquivo aberto sem internet.
- **Botão direito numa palavra marcada:** sugestões (com acentos, letras trocadas, coladas), **Ignorar** e **Adicionar ao dicionário**. O dicionário pessoal (por idioma) fica no navegador e se gerencia na mesma janela.
- Não marca a palavra que você está digitando, números, endereços, e-mails, siglas de até 5 letras, `CamelCase`, código e fórmulas. O corretor do navegador deixa de aparecer nos textos da página (só volta em navegador sem o recurso de realce).
- Licenças dos dicionários em `vendor/dict/LICENSE-*.txt` (LGPL/MPL para o pt-BR; SCOWL para o en-US).

### 1.27.1 · 14/11/2026 · Equação: espaços digitados em índices e expoentes

- Dentro de **índices e expoentes** (`\sigma_{idade > 18 \land nota < 7}`, `x^{n + 1}`) o TeX ignora espaços e não deixa folga em volta de `>`, `=`, `∧`. Agora os espaços **digitados** viram espaços visíveis, e o que está fora de índices continua com o espaçamento automático do KaTeX. Espaços logo depois de `{` e antes de `}` são descartados.

### 1.27.0 · 14/11/2026 · Equação: botões de sempre de volta e modelos com letras de exemplo

- **Atalhos rápidos de volta.** O painel da Equação mostra de novo, à vista, os botões de antes: **Estruturas** (a/b, √, ⁿ√, xⁿ, xₙ, Σ, ∫, lim, vec, x̄, ∂, abc, parênteses) e **Símbolos** (± × · ÷ ≤ ≥ ≠ ≈ ∞ → ⇒ ° ∝ ∈), mais **Operações de conjuntos** e **Operadores lógicos** (recolhidos). Funcionam como antes: um clique insere no cursor; o texto selecionado entra dentro da estrutura. As paletas **Matemática e Física** e **Química e Bioquímica** continuam logo abaixo, em «Mais modelos, com campos e busca».
- **Modelos com letras de exemplo.** Os modelos das paletas entram com letras no lugar dos campos vazios (`\frac{a}{b}`, `x^{n}`) e a primeira fica selecionada: é só digitar por cima (`N` vira `N^{A}` com Tab). Se você inserir um modelo dentro de uma letra de exemplo ainda não editada, ele toma o lugar dela.
- **Botões que mostram o resultado.** Os quadradinhos vazios dos botões da paleta foram trocados pelo modelo desenhado com as mesmas letras que entram no campo, e a prévia mostra o mesmo.
- **Reduzir sozinha para caber** confere de novo a medida quando as fontes da fórmula terminam de carregar (antes a fórmula podia ficar com barra de rolagem mesmo com a opção ligada). O limite continua sendo 40% do tamanho escolhido.
- **Palavras acentuadas e 'trechos entre aspas simples'.** Dá para escrever `restrição`, `seleção`, `João` direto na fórmula (antes o ç/ã saía como «c» com «\c» na tela). Um trecho entre aspas simples, como `\sigma_{curso='Ciência da Computação'}(Aluno)`, vira texto reto com os **espaços e números exatamente como digitados**. O apóstrofo de derivada (`f'(x)`, `A'`) continua funcionando. Textos já dentro de `\text{…}` e fórmulas químicas `\ce{…}` não são tocados.

### 1.26.3 · 14/11/2026 · Acessibilidade sem tela em branco; sublinhado contínuo

- **Botão Acessibilidade:** em aulas com o bloco **Casos reais** ou **Por que isto importa** (cujo campo `columns` é um número), a conferência dava erro e o editor ficava em **tela em branco**, sem nem os menus. Corrigido: a conferência agora lê esses blocos normalmente (o mesmo erro também podia atrapalhar a conferência do pacote de entrega). Se algum outro problema surgir na conferência, o painel mostra um aviso com o botão Fechar, em vez de derrubar o editor.
- **Sublinhado e tachado contínuos:** o traço não é mais interrompido sob as letras com cauda (g, p, q, y), vírgulas, parênteses e outras pontuações que estiverem dentro do trecho sublinhado. Vale no editor, no Visualizar e na aula exportada (HTML, pacote e SCORM). Para a pontuação ficar sublinhada, ela precisa estar dentro da seleção quando você aplica o sublinhado.

### 1.26.2 · 14/11/2026 · «Limpar marcas» (✕) funciona de verdade

- O botão **✕** da barra de seleção não tirava nada quando o trecho selecionado estava **dentro** de uma marca (a palavra inteira sublinhada, com Rabisco, em negrito, etc.): o texto era reinserido dentro da mesma marca. Agora ele sai de dentro das marcas que o envolvem (sublinhado, superlinhado, tachado, negrito, itálico, Rabisco, marca-texto, link, termo, sobrescrito e subscrito), e o que vem antes e depois do trecho continua marcado como estava.

### 1.26.1 · 14/11/2026 · Precaução com o corretor ortográfico no modo Visualizar

- Ao passar de **Editar** para **Visualizar**, o texto é refeito e a verificação ortográfica do navegador fica desligada, para não sobrar nenhum sublinhado do corretor. É uma precaução: o traço vermelho irregular que motivou esta mudança era a marca **Rabisco**, e não o corretor. No modo Editar nada mudou.

### 1.26.0 · 13/11/2026 · Editor de equações ampliado: Matemática e Física, Química e Bioquímica

O painel do bloco **Equação** continua escrevendo LaTeX (as equações já salvas abrem e editam como antes), mas agora tem **dois botões que abrem as paletas**: **Matemática e Física** e **Química e Bioquímica**. O painel começa enxuto; a paleta só aparece quando você a abre.

- **Modelos com campos.** Clicar num botão tracejado insere uma estrutura editável no cursor; **Tab** vai de campo em campo, **Shift+Tab** volta, **Alt+→** (ou Tab no último campo) sai da estrutura, **Esc** encerra. Se houver um trecho selecionado, ele entra no primeiro campo (selecione `a+b`, clique em raiz e saem `√(a+b)`). Modelos dentro de modelos (fração com raiz no numerador) funcionam, e o Tab continua nos campos que faltavam. **Desfazer** e **Refazer** (e Ctrl+Z / Ctrl+Y) acompanham cada inserção.
- **Busca** por nome ou símbolo nas duas paletas (`derivada parcial`, `pertence`, `sigma`, `norma`, `integral dupla`, `ATP`…), **prévia** do botão sob o mouse ou o foco, nomes acessíveis em português («Inserir modelo: Fração empilhada») e setas do teclado entre os botões de cada grupo.
- **Matemática e Física:** grupos Estruturas (frações e raízes aninhadas, expoentes e índices, delimitadores que crescem com a expressão, intervalos, marcas sobre expressões com chaves e anotação, binomial, avaliação nos limites), Gregas (24 minúsculas e 24 MAIÚSCULAS em ordem alfabética, mais as formas alternativas ϵ ϑ **ϰ** ϖ ϱ ς («sigma final») ϕ **ϴ** num grupo menor), Funções e operadores nomeados, Cálculo (limites comuns, laterais e no infinito; derivadas ordinárias, parciais, de ordem superior e mistas; ∑ ∏ ⋃ ⋂; integrais ∫ ∬ ∭ ∮ ∯ e aninhadas; ∇, divergência, rotacional, laplaciano), Símbolos, Conjuntos, Lógica (∃!, ⊢ «dedutibilidade», ⊨ «consequência semântica»…), Notação científica e unidades, e Física, estatística e álgebra linear (grupos avançados, recolhidos).
- **Construtor de matriz, sistema e função por partes:** matriz com parênteses ou colchetes, vetor-coluna, vetor-linha, determinante, sistema com chave, função por partes (valor e condição) e equações alinhadas em «=» ou em outro sinal. **+/− linha e coluna** sem perder as outras células, e **Ler a tabela do cursor** para editar depois uma que já está no texto.
- **Letras gregas parecidas com latinas** (Α Β Ε Ζ Η Ι Κ Μ Ν Ο Ρ Τ Υ Χ e ο) entram como letra grega e continuam gregas ao salvar, reabrir e exportar; Σ≠∑, Π≠∏, Δ≠∆ e ϵ≠∈ ficam distintos.
- **Química e Bioquímica** (notação `\ce{…}` do mhchem, que acompanha o KaTeX e entra nos pacotes exportados): grupos **Fórmulas** (símbolos de elementos em letra reta, `Co` ≠ `CO`, índices, parênteses e colchetes, cargas com magnitude antes do sinal, isótopos com massa e número atômico em campos separados, hidratos, coeficiente + fórmula + estado), **Reações** (setas de reação, equilíbrio e ressonância, anotação acima e abaixo da seta, modelos de equação molecular, iônica, iônica líquida e semirreações, etapas encadeadas e equações alinhadas), **Orgânica** (ligações simples, duplas e triplas em linha, fórmulas condensadas, grupos funcionais) e **Bioquímica** (ATP, ADP, AMP, Pᵢ, PPᵢ, NAD⁺, NADH, NADP⁺, NADPH, FAD, FADH₂, CoA, acetil-CoA; reações enzimáticas; fosforilação, hidrólise e oxirredução marcadas como «representação abreviada»; cinética de Michaelis–Menten e Lineweaver–Burk; Kₐ, pKₐ, K_eq, pH e Henderson–Hasselbalch). Química e matemática se combinam na mesma fórmula (`[S]` numa fração mantém a tipografia da espécie).
- **Construtor de reação:** reagentes e produtos com coeficiente, fórmula e estado ((s) (l) (g) (aq)) em campos separados, setas rotuladas com texto acima e abaixo (Δ e hν em um clique), etapas encadeadas, e **Ler a reação do cursor** / **Atualizar** para editar uma reação já escrita.
- **Fórmula compacta (estilo de linha de texto):** nova opção do bloco, com frações, somatórios e limites menores, como numa frase. Fórmula escrita no meio de um parágrafo continua sendo um bloco (limite conhecido).
- **Exemplos prontos** de matemática, química e bioquímica.
- **Abrir:** o seletor de arquivos do botão **Abrir** continua filtrando só o que serve (`.json` ou `.JSON`, em qualquer caixa, e `.html`) e também reconhece uma **aula exportada em HTML** (arquivo único), que guarda a aula dentro. Arquivo que não é aula (um PDF, por exemplo) avisa com uma mensagem clara dizendo o que procurar.
- **Limites desta versão:** a edição continua em campo de texto LaTeX com campos guiados (não é edição direta sobre a fórmula desenhada); desenho de moléculas, verificação de balanceamento e balanceamento automático ficam para uma etapa própria; o `\ce{…}` não entende tudo o que a química escreve, e o que o renderizador recusar aparece como «Fórmula com erro de sintaxe» com o texto digitado preservado. Sintaxes que o KaTeX não tem (`\increment`, `\lcm`, `\sideset`…) não estão nos botões. Testes automáticos em `tests/equacoes.test.js`.

### 1.25.1 · 13/11/2026 · Sublinhado e superlinhado que se combinam

- Sublinhado, superlinhado e tachado agora são marcas independentes que se somam: dá para sublinhar três palavras e superlinhar só duas delas (como chave primária e chave estrangeira na descrição de uma tabela de banco de dados). Antes, aplicar um podia apagar o outro.
- Aplicar de novo num trecho já marcado desfaz só aquele trecho; o resto da marca e as outras marcas continuam.
- O superlinhado é uma linha contínua, sem falhas nas letras altas (d, l, t).

### 1.25.0 · 13/11/2026 · Letras gregas, equação sem moldura e mais formatação de texto

- **Equação nova sai sem moldura.** O padrão do bloco Equação passa a ser sem a caixa com borda (a opção continua no painel). Equações que já existem nas aulas não mudam.
- **Quadro de letras gregas** no painel da Equação, com o alfabeto completo e um botão para alternar entre **minúsculas** (com as variantes ε/ϵ, θ/ϑ, π/ϖ, ρ/ϱ, σ/ς, φ/ϕ) e **MAIÚSCULAS**; a escolha fica lembrada neste navegador. As letras gregas saíram da lista «Símbolos».
- **Texto:** a barra que aparece ao selecionar um trecho ganhou **sublinhado**, **superlinhado** (traço acima), **tachado**, **sobrescrito** (x²) e **subscrito** (H₂O). «Limpar marcas» também remove esses.

### 1.24.0 · 12/11/2026 · Diagramas nos slides

- Novo tipo de slide **diagrama**, desenhado pelo ClassAtelier a partir de peças prontas, nas cores da paleta: **eco** (o pulso vai, bate no alvo e volta, com a medida), **ondas** (até 3 comprimentos de onda comparados, com o λ marcado), **curva** (gráfico qualitativo com até 3 séries e marcas no eixo), **reflexão** (superfície lisa, especular, × rugosa, difusa), **geometria de visada** (plataforma, nadir, feixe oblíquo e ângulo), **camadas** (atravessadas por um feixe que enfraquece) e **Bragg** (ondas do mar com λ_B e o feixe em ângulo). Novo arquivo `slides-diagram.js`. Requer ClassAuthor 1.21.0.
- No PowerPoint, o diagrama entra como imagem PNG nítida (com fundo transparente).

### 1.23.0 · 12/11/2026 · Slides mais visuais, com todas as equações, e símbolos no PowerPoint

- **Quatro tipos novos de slide**, desenhados pelo ClassAtelier: **conta resolvida** (dados → linhas da conta → resultado em destaque), **ciclo** (etapas em círculo, com setas), **escala** (régua ou espectro com marcas, como as bandas de P a Ka ou a escala em dB) e **gráfico de barras** (só com números que estão no texto). Também no PowerPoint.
- **Todas as equações entram:** as equações da aula (blocos Equação) vão para o plano do deck com a regra de que cada uma ganha seu slide de fórmula, convertida para símbolos Unicode; quando o texto traz valores, entra também a conta resolvida. O plano passa a exigir que ao menos metade dos slides seja visual. Requer ClassAuthor 1.20.0.
- **PowerPoint sem símbolos perdidos:** letras gregas, sobrescritos e subscritos (λ, σ⁰, Δ, vᵣ, 10⁻³), setas e sinais matemáticos vão em Cambria Math, que vem com o Office; a Space Grotesk não tem grego e o PowerPoint mostrava quadradinhos. Vale também para as tabelas.

### 1.22.0 · 12/11/2026 · Slides planejados pela aula inteira, PowerPoint e mais paletas

- **Conteúdo melhor:** antes de escrever, a IA lê a aula inteira e planeja os N slides de uma vez (seção, tipo, título e ideia de cada um), sem repetir conceito; glossário e revisão ficam com no máximo 1 slide; nada repete a pergunta da aula. Cada parte é escrita seguindo o plano e vendo os títulos do deck inteiro. Analogias, exemplos próximos e contas resolvidas passam a ser permitidos (fatos, números e autores continuam só os do texto). Requer ClassAuthor 1.19.0.
- **Seções certas:** as aulas vindas do ClassAuthor têm um único Tópico de conteúdo com todos os títulos dentro; antes isso virava uma seção só (roteiro com 1 item e slides repetidos). Agora cada título de nível 2 dentro do Tópico abre uma seção; subtítulos (nível 3) ficam dentro dela.
- **Baixar PowerPoint (.pptx)**: deck editável, com paleta, fontes, figuras (convertidas para PNG) e notas do apresentador. Usa o PptxGenJS 3.12.0 (`vendor/pptxgen.bundle.js`, MIT), carregado só quando clicado; novo arquivo `slides-pptx.js`.
- Mais três paletas: **Turquesa** (verde-azulado e âmbar), **Rubi** (carvão e vermelho) e **Nórdico** (azul-ardósia e verde-menta). São 12 no total.

### 1.21.0 · 12/11/2026 · Seis paletas novas para os slides

- Além de Descanso, Floresta e Grafite: **Oceano** (azul-petróleo e coral), **Vinho** (bordô e dourado), **Lavanda** (roxo e verde-água), **Areia** (café e laranja queimado), **Ipê** (magenta e verde-folha) e **Alto contraste** (preto, azul e amarelo, para projetor fraco ou sala clara). Todas passam no contraste mínimo de leitura (WCAG AA) nos textos.
- As paletas aparecem numa grade mais compacta na janela de slides.

### 1.20.0 · 12/11/2026 · Slides na quantidade pedida, com respostas nas notas

- **Quantidade exata de slides.** Além de Automático, Enxuto (12 de conteúdo) e Completo (32), a opção **Quantos eu quiser** aceita o número de slides de conteúdo. O total é sempre esse número **+ 8 fixos**, e a janela mostra a conta antes de gerar e no resultado.
- Os 8 fixos agora saem sempre, mesmo se a IA falhar na moldura: Capa, A Pergunta da Aula, Roteiro, Objetivos de Aprendizagem, Síntese, **A Pergunta que Fica** (novo slide, com caminhos para pensar e orientação de resposta nas notas), Referências e Créditos. As referências ficam num slide só (a letra encolhe se forem muitas).
- Seções grandes viram partes de até 8 slides por chamada; se a IA devolver menos, o ClassAtelier pede o que falta sem repetir assunto; se falhar, completa com slides simples na mesma quantidade.
- **Notas completas e respostas.** Todo slide sai com notas detalhadas; todo slide com pergunta ou reflexão leva a **RESPOSTA** detalhada nas notas (pedida à parte quando faltar). Novo botão **Baixar notas (.txt)**. Requer ClassAuthor 1.18.0.
- **Como gerar a chave de IA?** Novo link em «Acesso ao ClassAuthor» (vale para slides, figuras e resumo de vídeo), com o passo a passo da Anthropic e da OpenAI e links para as páginas oficiais de chaves e de créditos.

### 1.19.0 · 12/11/2026 · Botão Slides

- Novo botão **Slides**, na barra de cima: gera uma apresentação profissional da aula aberta, escolhendo só a **paleta** (Descanso, Floresta ou Grafite) e o **tamanho** (Automático, Enxuto ou Completo). A IA do ClassAuthor (rota `/api/slides`, ClassAuthor 1.17.0) escolhe o conteúdo de cada seção dentro de um catálogo fechado de tipos de slide, com notas do apresentador; capa, pergunta, roteiro, objetivos, síntese, referências e créditos entram sozinhos.
- Sai um arquivo `.html` único, com navegação por teclado, notas (N), tela cheia (F) e impressão de um slide por página (PDF). Com a pasta do projeto ligada, a cópia vai para a nova subpasta `slides/`.
- Trocar a paleta depois de gerar refaz o visual na hora, sem gastar IA. Novos arquivos: `slides-render.js` (paletas, divisão em seções e desenho) e `slides.jsx` (diálogo).

### 1.18.3 · 12/11/2026 · Títulos longos na lista de endereços

- Em **Montar o curso** (depois de publicar) e em **Colocar no Moodle**, o título comprido de uma aula agora **quebra em várias linhas**, em vez de passar por cima do endereço e dos botões.

### 1.18.2 · 12/11/2026 · Publicar no GitHub: avisos mais claros

- O aviso «GitHub Pages: não consegui ligar (O token não tem permissão para isso… Contents…)» enganava: aparecia quando o token (de escopo fino) **não tem a permissão «Pages»**, mas os arquivos já tinham sido publicados. Agora o app diz exatamente isso, **testa se o site já responde** e orienta: ligar em Settings → Pages ou acrescentar «Pages: Read and write» ao token.
- «Publicado: 2 arquivo(s) enviado(s) de 57» passa a dizer «2 arquivo(s) novo(s) ou alterado(s) enviado(s); os outros 55 já estavam iguais no GitHub». O app só envia o que mudou.

### 1.18.1 · 12/11/2026 · Foto do autor no cabeçalho não distorce mais

- No bloco Cabeçalho da aula, a **foto do autor** em retrato (mais alta que larga) saía esticada, como um oval, e vazava do círculo. Agora o círculo tem tamanho fixo (44 px) e a foto, de qualquer proporção, é recortada para preenchê-lo, sem deformar. Vale no editor, na prévia e nas aulas exportadas (HTML, SCORM, site). Aulas já exportadas precisam ser exportadas de novo para receber a correção.

### 1.18.0 · 12/11/2026 · Imagens inseridas guardam o original e se ligam à figura sugerida

- Em **«Inserir imagem no cursor»**, quando a aula veio do ClassAuthor com imagens sugeridas (foto, Napkin, diagrama), aparece a lista **«Esta imagem é uma figura sugerida pelo ClassAuthor?»**. Ao escolher uma, o pedido para o ChatGPT (ou o texto para o Napkin) fica ali para copiar, e o **texto alternativo e a legenda já vêm preenchidos**.
- A imagem inserida fica ligada à figura (`slotId` `figure-<id>`). Quando a semana volta ao ClassAuthor, essa figura sai da lista «Imagens sugeridas desta semana» sozinha, e já não aparece mais nesta lista do editor.
- **Cópia do original em `imagens/`**: com a pasta do projeto ligada, o arquivo original é gravado com o nome da semana e da figura (`S2-fig-1-napkin.png`; imagem avulsa: `S2-imagem-20261112-104500.png`). Se a pasta fizer parte de um projeto do ClassAuthor, vai para a pasta `imagens/` do projeto. Sem pasta ou sem permissão, um aviso diz que a cópia **não** foi guardada.
- Imagens criadas com IA (SVG) também ganham cópia em `imagens/`.

### 1.17.8 · 04/11/2026 · Seletor de ícones com busca em português e inglês

- O seletor de ícones (blocos Destaque, Atenção, Reflexão, Eyebrow, Destaques com ícones, Cards e Slider) agora pesquisa nos **1.392 ícones gratuitos do Font Awesome 6.5** (antes, cerca de 85). A busca entende **português e inglês** («saúde», «gato», «prova», «dinheiro», «graph», «wrench»…), ignora acentos e plural, aceita mais de uma palavra, mostra os mais parecidos primeiro e traz 48 por vez com «Mostrar mais». Sem resultado, o botão «Usar «nome» como nome do ícone» grava o que foi digitado.
- Novo arquivo `icones.js` (catálogo e termos de busca), gerado por `_build/mk_icones.py` a partir dos metadados oficiais do Font Awesome e de um dicionário em português.
- Referências: autor-entidade em minúsculas («gartner.») vai para MAIÚSCULAS com o título em negrito (motor da ClassAuthor 1.15.8).
- Manual Class com as capturas de tela refeitas.

### 1.17.7 · 04/11/2026 · Manual Class: Ficha do ClassAuthor com o botão «Organizar lista»

- Só o Manual Class mudou: descreve que o ClassAuthor também corrige as referências da Ficha da disciplina apenas pelo botão. O ClassAtelier em si não mudou.

### 1.17.6 · 04/11/2026 · Referências: só o botão corrige, conforme a NBR 6023:2025

- **Nada muda sozinho**: a correção e a ordenação só acontecem quando você clica em **«Organizar lista (corrigir e ordenar)»**. Colar, digitar ou adicionar uma referência não altera nada; o botão corrige tudo de uma vez e a lista «A conferir» mostra só o que não dá para resolver por falta de informação.
- O motor segue a **ABNT NBR 6023:2025**: endereço sem « < > »; obra sem autor entra pelo título (primeira palavra em maiúsculas, sem negrito); lei com a data no negrito; matéria de portal ou jornal com o negrito no nome do veículo; «[ano]» no lugar do antigo «[s. d.]» e «[S. l.: s. n.]» quando faltam local e editora.

### 1.17.5 · 04/11/2026 · Referências: título sempre em negrito

- O **título sai sempre em negrito**: a mensagem «falta o destaque (negrito) no título» deixou de existir. Com autor, o título é o trecho logo depois dele; sem autor, a obra entra pelo título (negrito e primeira palavra em maiúsculas).
- O que não existe ganha marcador no lugar certo, com a tipografia certa: **«[título]»** em negrito, «[ano]», «Acesso em: [dia mês ano].». Um endereço colado sozinho vira «**[TÍTULO]**, [ano]. Disponível em: <endereço>. Acesso em: [dia mês ano].».

### 1.17.4 · 04/11/2026 · Referências: sem editora, entidade como autor e o que falta à vista

- **Autor entidade** («Gartner.», «Google Cloud.») vai em MAIÚSCULAS; o negrito volta só ao título mesmo em referências **sem editora** («Autor. Título, ano.»), com **ano colado ao título**, com **aspas** no título (reportagem, o jornal fica em negrito) e com **data por extenso** («2 de fevereiro de 2025» vira «2 fev. 2025»; a data de leis fica por extenso).
- O que a norma pede e não dá para deduzir **aparece na própria referência, no lugar certo**: «[ano]» e «Acesso em: [dia mês ano].». A conferência lista o que trocar.

### 1.17.3 · 04/11/2026 · Referências: desfaz negrito fora do título e arruma digitação

- Negrito na **referência inteira**, no autor, na editora ou em vários trechos é desfeito e o negrito volta só ao título.
- Arruma **espaços e pontuação**, **caixa** (minúsculas, nome em MAIÚSCULAS, título todo em maiúsculas) e a forma **Autor (ano)**.

### 1.17.2 · 04/11/2026 · Referências: casos que a correção automática deixava passar

- A correção automática agora também atua em **referência com link** (o texto é corrigido e o link continua no lugar), em **autor entidade com órgão e documento online sem editora** (BRASIL. Ministério da Educação. **Título**. Brasília, 2018.) e em **editora com ponto antes do ano** («Campinas: Papirus. 2000» vira «Campinas: Papirus, 2000.»).
- **Obra sem autor** (Título. Local: Editora, ano.) entra pelo título: negrito e primeira palavra em maiúsculas.
- O **Manual Class** passa a citar o ClassAuthor 1.15.2.

### 1.17.1 · 04/11/2026 · Manual Class: capa atualizada

- A capa do **Manual Class** mostrava as versões da primeira edição, a data de 30/10/2026 e 105 capturas. Agora traz as versões atuais dos três aplicativos, a data e as 115 capturas de tela. O ClassAtelier em si não mudou.

### 1.17.0 · 04/11/2026 · Referências: correção automática do que a norma resolve sem dúvida

- O quadro ABNT do bloco Referências **corrige sozinho**, ao sair do campo ou ao abrir o bloco, sem apertar botão: acha o **título e põe o negrito** (livro, revista do artigo, obra de um capítulo, «Lei nº» de leis e normas), põe o **autor em «SOBRENOME, Nome»** quando o resto da referência confirma a estrutura («Paulo Freire.», «Silva, Ana.», «Ana Souza e Bia Lima.»), e segue com 4+ autores, *et al.*, «(Org.)», edição, `< >` na URL e data de acesso.
- **A conferir** passa a mostrar só o que sobrou depois da correção: falta informação que não dá para deduzir (ano, autor, «Acesso em») ou a referência não tem estrutura clara, e o app não adivinha.
- A prévia, o HTML exportado e o texto da aula já saem com as referências corrigidas e em ordem alfabética, mesmo em aulas que você nunca abriu no painel.
- Mesmo motor do ClassAuthor 1.15.0.

### 1.16.0 · 04/11/2026 · Referências na ABNT NBR 6023

- **Quadro «ABNT NBR 6023: organizar e conferir»** no painel do bloco Referências. **Organizar lista** corrige o que a norma decide sem dúvida e põe a lista em ordem alfabética: 4 ou mais autores viram o primeiro com *et al.* (sem itálico), o negrito sai do subtítulo, «(org.)» vira «(Org.)», «2ª ed.» vira «2. ed.», a 1ª edição deixa de ser indicada, a URL fica entre `< >` e a data de acesso segue «5 mar. 2026» (maio por extenso). **A conferir** mostra, por referência, o que falta ou destoa (forma, não verdade da obra).
- **Montar uma referência por campos** (livro, capítulo, artigo de periódico, site ou documento digital): o motor escreve o texto pelos modelos da norma. «Paulo Freire» vira «FREIRE, Paulo», instituição em maiúsculas, até 3 autores separados por «; », e faltando local, editora ou ano entram [S. l.], [s. n.] e [s. d.]. DOI vira URL e a data de acesso padrão é hoje.
- **Na aula** (prévia, HTML, SCORM, pacote e PDF) as referências saem sempre em **ordem alfabética**, alinhadas à esquerda, **sem recuo deslocado nem marcadores** e com uma linha em branco entre elas; o espaçamento dentro de cada uma é simples. O texto da aula (Copiar texto) também sai assim, sem «- ».
- O motor é o `abnt.js`, cópia do que o ClassAuthor 1.14.0 usa: os dois apps seguem as mesmas regras.

### 1.15.1 · 04/11/2026 · Um só quadro de acesso ao ClassAuthor

- O painel do bloco Vídeo pedia o código de acesso (e a chave de IA) em dois lugares, na busca de legendas e no resumo com IA. Agora há **um só quadro, «Acesso ao ClassAuthor»**, no começo dos recursos do vídeo: código, chave de IA própria, «Lembrar o código neste navegador» e endereço. Ele abre sozinho enquanto está vazio e fica recolhido, com ✓, depois de preenchido.
- O que se digita vale para **tudo que usa o ClassAuthor**: buscar legendas, resumo com IA e figuras com IA (a janela «Inserir imagem → Criar com IA» lê os mesmos dados). Quem trocar de professor só precisa preencher uma vez.
- A chave de IA continua só na sessão da aba; o código só é lembrado se a caixa estiver marcada. Sem mudança no que vai ao servidor.

### 1.15.0 · 04/11/2026 · Escolher o que aparece junto do vídeo

- No painel do bloco **Vídeo**, o grupo **O que aparece na aula, junto do vídeo** tem três interruptores: **Faixa de legenda** (letras amarelas sob o vídeo), **Resumo do vídeo** e **Transcrição**. Todos vêm ligados. Desligar esconde da aula (HTML, SCORM, pacote e PDF), mas **guarda o conteúdo** no painel, para ligar de novo quando quiser.
- Desligando a **Transcrição**, o verificador de acessibilidade deixa de contá-la como alternativa ao vídeo (e avisa de novo, se o vídeo também não tiver legendas conferidas). O campo e o arquivo de legenda continuam guardados.
- Quando só a faixa e a transcrição estão desligadas, a página não carrega o controle do player do YouTube à toa; o vídeo se comporta como o de antes.
- O aviso **«Vídeo sem título descritivo»** do verificador de acessibilidade agora também aceita o campo **Legenda** como nome do vídeo: só avisa quando o título sobre o vídeo **e** a Legenda estão vazios ou genéricos («Vídeo», «Legenda do vídeo.»). Na aula, o leitor de tela anuncia o título e, se ele for genérico, a Legenda.
- Aulas já feitas continuam iguais: sem nenhuma chave ainda gravada, os três aparecem como antes.

### 1.14.0 · 04/11/2026 · Resumo do vídeo (tópicos com tempo)

- No painel do bloco **Vídeo** há **Resumo do vídeo (tópicos com tempo)**. Na aula ele aparece abaixo do vídeo, aberto, **antes da Transcrição**: títulos, tópicos curtos e, em cada tópico, o tempo (ex.: 5:48). **Clicar no tempo leva o vídeo àquele trecho** (se o vídeo ainda não começou, começa dali) e o tópico em andamento fica destacado enquanto o vídeo toca. No PDF o resumo sai aberto, com os tempos em texto.
- **Colar o resumo**: formato Markdown simples (`# Seção`, `## Subseção`, `- [5:48] tópico`). Entende o resumo copiado do Video Highlight (tempo no fim, como `[5:48](link)`), tempos entre colchetes ou parênteses no começo, negrito e links. Linha sem tempo vira tópico comum. O campo mostra quantos tópicos têm tempo.
- **Gerar resumo com IA**: usa as falas do arquivo de legenda (com tempos) ou, sem ele, o texto da Transcrição (sem tempos). Passa pelo ClassAuthor 1.13.0 ou mais novo, com o código de acesso ou a chave de IA própria; tem custo, e o painel avisa para conferir texto e tempos, porque a IA pode errar. O resumo gerado vira texto no mesmo campo, então dá para corrigir à mão. Pede confirmação antes de substituir um resumo existente.
- Na aula exportada o resumo funciona igual (HTML, SCORM, pacote): a sincronia e o clique no tempo usam o mesmo controle do player do YouTube da legenda sincronizada.
- Aulas já feitas continuam iguais: sem resumo, nada muda.

### 1.13.0 · 04/11/2026 · Legenda sincronizada no bloco Vídeo

- No painel do bloco **Vídeo** há **Legenda sincronizada (arquivo .srt ou .vtt)**: o professor escolhe o arquivo de legenda do vídeo e a fala aparece **sob o vídeo, em letras amarelas sobre fundo escuro** (como legenda de cinema), acompanhando o que está sendo dito. Não mexe no player do YouTube.
- Abaixo fica a **Transcrição** recolhida: ao abrir, o aluno vê todas as falas com o tempo de cada uma, a fala atual destacada e a lista rolando sozinha; **clicar numa fala leva o vídeo àquele ponto** (se o vídeo ainda não começou, ele começa dali).
- O texto do arquivo também vai para o campo **Transcrição** (em parágrafos), que continua sendo o que sai no PDF, o que o leitor de tela lê e o que conta no verificador de acessibilidade. A faixa em si é escondida do leitor de tela (para não anunciar cada frase) e do PDF.
- Aceita as legendas automáticas do YouTube, que trazem falas sobrepostas e algumas com tempo fora de ordem; essas últimas são reposicionadas entre as vizinhas. O botão **Remover sincronia** apaga só as falas com tempo e mantém o texto.
- A sincronia usa a API oficial de controle do player do YouTube. Se a página bloquear `youtube.com/iframe_api` (algumas redes e plataformas) ou a aula for aberta direto do computador, a faixa avisa e a transcrição completa continua funcionando, sem sincronia.
- Aulas já feitas continuam iguais: sem arquivo de legenda, o bloco se comporta como antes.

### 1.12.0 · 03/11/2026 · Alinhamento do texto do Parágrafo

- O bloco **Parágrafo** ganhou **Alinhamento do texto** no painel: **Esquerda** (padrão), **Centro**, **Direita** e **Justificado**. Vale para o bloco inteiro e sai igual na aula exportada (HTML, pacote HTML, SCORM e curso).
- O justificado liga a hifenização automática. Como os espaços irregulares entre as palavras podem atrapalhar quem tem dislexia ou baixa visão, o painel avisa e o verificador de acessibilidade dá uma **dica** em parágrafos justificados com mais de 300 caracteres (WCAG 1.4.8).
- Ao quebrar um parágrafo (Quebrar parágrafo aqui, inserir bloco no cursor), a parte nova herda o alinhamento. Aulas antigas continuam à esquerda.
- Campo `align` nas propriedades do bloco (`left`, `center`, `right`, `justify`); o JSON da aula continua abrindo em versões anteriores, que ignoram o campo.

### 1.11.0 · 03/11/2026 · Chave de IA própria nas figuras e legendas

- Em **Inserir imagem → Criar com IA** e em **Buscar legendas do YouTube** há um campo novo, opcional: «Sem o código? Use a sua chave de IA (Anthropic ou OpenAI)». Quem não tem o código de acesso do ClassAuthor usa a própria chave; o servidor do ClassAuthor a usa na hora, sem guardar nem registrar, e nunca usa as chaves do dono sem o código.
- A chave fica só na sessão da aba (nunca em `localStorage`) e segue em cabeçalhos `x-aula-ai-key` e `x-aula-ai-provider`.
- Exige o ClassAuthor 1.12.0 ou mais novo.

### 1.10.1 · 03/11/2026 · Manual Class atualizado

**Acrescentado**
- O **Manual Class** (botão **Manual ↗**) descreve agora tudo o que entrou nas versões 1.6.0 a 1.10.0: Pacote de entrega, Transcrição e legendas do YouTube, Modo apresentação e a lista de fóruns para criar no Moodle, com capturas de tela novas. Também cobre as novidades do ClassAuthor 1.4.0 a 1.11.0 e do ClassAcervo 1.3.0 e 1.4.0.

### 1.10.0 · 03/11/2026 · Fóruns para criar no Moodle

**Acrescentado**
- Em **Exportar → Colocar no Moodle…**, nova seção **Fóruns desta aula para criar no Moodle**: lista cada bloco de fórum da aula com a situação («A CRIAR» ou «JÁ TEM ENDEREÇO»), a seção da aula e os prazos, com os botões **Copiar nome** e **Copiar descrição** (a descrição junta a pergunta, os prazos, as regras e os critérios, e vai formatada para colar no editor do Moodle) e **Baixar a lista (.txt)**.
- O **Pacote de entrega** ganhou a pasta **moodle/** com `foruns-para-criar.txt`, e o LEIA-ME avisa quantos fóruns ainda estão sem endereço.

**Por quê**
- O fórum de verdade é uma atividade do Moodle (o bloco da aula só apresenta e leva até ele). Agora a lista do que criar sai pronta; depois de criar, é só colar o endereço do fórum no bloco e publicar de novo.

### 1.9.0 · 03/11/2026 · Modo apresentação

**Acrescentado**
- Botão **Apresentar** na barra superior: abre a aula em **tela cheia, uma seção por vez** (cada bloco de nível mais alto é uma tela), para projetar em sala ou numa videochamada. Nada é exportado nem gravado.
- Teclado: **→ ↓ Page Down Espaço** avança; **← ↑ Page Up** volta; **Home / End** vão ao começo e ao fim; **I** abre o índice das seções; **+ / −** mudam o tamanho do texto; **F** alterna a tela cheia; **Esc** sai. Em celular e tablet, deslize para os lados.
- Barra de controles (anterior, contador, próxima, A−/A+, tela cheia, sair) que some depois de 3 segundos sem movimento. Barra de progresso fina no topo. Índice com o título de cada seção.
- No editor, a apresentação começa pela seção do bloco selecionado; na prévia, pela primeira.
- Tamanho do texto de 100% a 200%, lembrado neste navegador.
- Acessibilidade: janela com `role="dialog"`, aviso por leitor de tela a cada troca («Seção 3 de 12: título») e foco devolvido ao botão ao sair.

### 1.8.0 · 03/11/2026 · Buscar legendas do YouTube

**Acrescentado**
- No bloco **Vídeo (YouTube)**, o botão **Buscar legendas do YouTube** traz para o campo Transcrição o texto das legendas que o próprio YouTube publica para o vídeo (feitas por pessoa ou automáticas), já em parágrafos. Não usa IA e não gera custo. Se o vídeo não tem legenda, ou o YouTube não responde, o botão diz o motivo e o campo continua para colar à mão.
- Se o campo já tinha texto, o app pede um segundo clique antes de substituir.
- Legenda automática vem marcada como rascunho: aparece a opção **Revisei a transcrição automática** e o verificador mostra a dica «Transcrição automática sem revisão» até você marcá-la.
- Usa o mesmo endereço e o mesmo código de acesso do ClassAuthor das figuras (o serviço de legendas está no ClassAuthor 1.10.0).

### 1.7.0 · 03/11/2026 · Transcrição de vídeo e áudio

**Acrescentado**
- Blocos **Vídeo (YouTube)** e **Áudio / Podcast** ganharam o campo **Transcrição** (texto, com parágrafos separados por linha em branco) e o campo **Ou link da transcrição**. Na aula, a transcrição aparece como uma seção recolhida «Transcrição» logo abaixo do player (aberta no PDF); o link aparece como recurso. A transcrição também vai para a exportação de texto.
- Bloco de vídeo: opção **Conferi: o vídeo tem legendas**, para quando as legendas já estão ativas no YouTube.

**Mudou**
- Verificador de acessibilidade: «Vídeo sem legendas nem transcrição» passou de dica a **aviso** (some quando há legendas conferidas, transcrição com 80 caracteres ou mais, ou link). O aviso «Áudio sem transcrição» também reconhece o novo campo.

### 1.6.0 · 03/11/2026 · Pacote de entrega

- Novo item **Exportar → Pacote de entrega (.zip)**: reúne em um único ZIP a aula em HTML (`aula/`), o pacote SCORM 1.2 (`scorm/`), o projeto editável (`projeto/`), o texto da aula (`texto/`) e o relatório de acessibilidade (`acessibilidade/`).
- **LEIA-ME.txt** na raiz: diz o que há em cada pasta e **o que ainda está pendente** (barreiras e avisos de acessibilidade que você não marcou como OK, resultado da conferência do SCORM, mais de uma avaliação final).
- Na pasta do projeto, o pacote vai para a subpasta nova **entrega/**.

### 1.5.1 · 03/11/2026 · Manual Class dentro do app

**Acrescentado**
- Botão **Manual ↗** no topo da paleta de blocos (ao lado de «Acervo»): abre o Manual Class numa aba nova, direto no capítulo do ClassAtelier. O manual fica na pasta `manual/` do repositório.

**Mudou**
- O título da aba do navegador segue o padrão dos três apps: «ClassAtelier - Editor de aulas interativas».

### 1.5.0 · 30/10/2026 · pasta do projeto

- Botão **Pasta** na barra superior (Chrome e Edge no computador): liga uma pasta do computador e tudo o que o ClassAtelier salva vai para ela, separado em subpastas: `projetos/` (o projeto aberto, gravado sozinho a cada alteração, e o Salvar), `html/` (arquivo HTML e pacote HTML), `scorm/`, `site/` (site do curso), `textos/` (texto da aula), `pdf/` (para salvar o PDF pela janela de impressão) e `outros/`.
- Se a pasta escolhida for a pasta de projeto criada pelo ClassAuthor 1.3.0, o ClassAtelier trabalha na subpasta `classatelier/` dela, ao lado dos arquivos que vêm do ClassAuthor. Em outra pasta, cria `classatelier/` dentro.
- Depois de recarregar a página, o navegador pede a autorização de novo (bolinha amarela, "Reconectar pasta"). Sem pasta, ou em navegadores sem suporte, os arquivos vão para Downloads como antes.
- `pasta.js` carrega direto no `index.html`; não entra nos pacotes exportados.

### 1.4.2 · 30/10/2026 · correção no bloco de código

- **Shift+Tab** numa linha sem seleção desfazia o recuo, mas deixava os espaços restantes selecionados: a próxima tecla apagava o recuo inteiro. Agora o cursor fica no lugar, com um nível a menos de recuo.

### 1.4.1 · 30/10/2026 · cursos organizados por aula

- Aula vinda de um curso que o ClassAuthor organiza **por aula** é salva como `AulaNN-título-ClassAtelier.json` (antes virava `SemanaNN-…`). A republicação no GitHub reconhece os dois nomes ao trocar a versão antiga. Cursos por semana seguem iguais.

### 1.4.0 · 29/10/2026 · bloco de código

- **Novo bloco «Código»** (paleta, em Texto; busca por "código", "python", "sql"…), para aulas de programação. O código é digitado ou colado direto na página, com destaque de sintaxe, recuo preservado, numeração de linhas opcional, cabeçalho com a linguagem e botão **Copiar código**.
- **Botão `</>` na barra de ferramentas** («Inserir bloco de código»): no cursor do parágrafo selecionado (o parágrafo se divide ali), depois do bloco selecionado ou no fim da aula. O painel do Parágrafo também ganhou **Inserir bloco de código no cursor**.
- Linguagens: Python, JavaScript, TypeScript, HTML, CSS, SQL, Java, C, C++, C#, PHP, JSON, XML, Bash e Texto simples.
- Edição: **Tab** recua (2 ou 4 espaços, ou tabulação), **Shift+Tab** desfaz o recuo, **Enter** mantém o recuo (e acrescenta um nível depois de `:` no Python ou de `{`, `[`, `(`), **Ctrl/⌘ + Enter** ou **Continuar o texto** sai do bloco e abre um parágrafo logo abaixo.
- Aparência clara, escura ou do aparelho; quebra de linhas opcional (senão, rolagem lateral); título/nome do arquivo e descrição para leitor de tela.
- Aula exportada (HTML, SCORM, site) mantém o destaque e o botão de copiar; o aluno seleciona e copia, mas não edita. O destaque é só visual: o código nunca é executado. Texto da aula (copiar/baixar) leva o código em bloco ```.
- Verificação de acessibilidade avisa bloco de código vazio.

### 1.3.0 · 29/10/2026 · imagem e quebras no cursor; ClassAcervo com endereço próprio

**Acrescentado ao painel do Parágrafo** (clique no ponto do texto e use o botão; o painel lembra onde estava o cursor)
- **Inserir imagem no cursor**: janela com duas abas. **Escolher imagem** (JPG, PNG, WebP, GIF ou SVG; foto grande é reduzida a 1600 px no lado maior) ou **Criar com IA** (descreva a figura; a IA do ClassAuthor devolve um diagrama/ilustração em SVG, com legenda e crédito «Ilustração criada por IA»). O parágrafo se divide no cursor e a imagem entra no meio, em linha própria. O texto alternativo é obrigatório, a menos que a imagem seja marcada como decorativa.
- **Quebrar parágrafo aqui**: o parágrafo vira dois, no cursor (o segundo sem capitular). Avisa quando o cursor está no começo ou no fim.
- **Quebrar tópico aqui**: o Tópico de conteúdo vira dois, no cursor; o que vem depois passa para um novo tópico logo abaixo, com o mesmo fundo e espaçamento. O botão também está no painel do próprio tópico. Tópico retrátil e slider não se dividem assim (o aviso explica).
- Ícone novo `separator-horizontal`.

**Criar com IA exige o ClassAuthor 1.2.0 ou mais novo** (rota `/api/figure`), o endereço dele e o código de acesso, que o editor guarda só na sessão (ou neste navegador, se você marcar «lembrar»). O ClassAtelier continua sem chave de IA própria.

**Mudou**
- Os atalhos **ClassAcervo ↗** (barra de ferramentas, menu e aviso de publicação) abrem **https://rgbittencourt.github.io/classacervo/**, o novo endereço do ClassAcervo.
- A pasta `acervo/` deste repositório virou só um aviso com redirecionamento. O app (código, estilos e capturas) está agora no repositório [rgbittencourt/classacervo](https://github.com/rgbittencourt/classacervo).

### 1.2.1 · 29/10/2026 · crédito aos dois autores

**Corrigido**
- A barra de créditos passou a dizer **«Desenvolvido pelos Profs. Rogério G. Bittencourt & Luís Lindner»**, em vez de citar só o Prof. Rogério.

### 1.2.0 · 29/10/2026 · equações: tamanho, moldura, conjuntos e lógica

**Acrescentado ao bloco Equação**
- **Tamanho da letra** (40% a 160%, com atalhos Pequena, Normal e Grande) e **Reduzir sozinha para caber**: uma fórmula comprida diminui só o necessário para caber na largura da página, sem barra de rolagem (acompanha a largura da tela, inclusive no celular). Desligando o ajuste, vale exatamente o tamanho escolhido.
- **Moldura opcional**: a caixa com borda pode ser desligada; o número continua à direita.
- Novos grupos de botões no painel: **Operações de conjuntos** (união, interseção, diferença, diferença simétrica, complementar, vazio, pertence, contido, produto cartesiano, chaves, conjunto por propriedade, cardinalidade, união e interseção de vários conjuntos, conjunto das partes, ℕ ℤ ℚ ℝ ℂ) e **Operadores lógicos** (e, ou, não, XOR, implicação, bicondicional, equivalência, ∀, ∃, ∄, verdadeiro, falso, portanto, pois, prova, satisfaz, NAND, NOR, negação com barra).
- Seis exemplos prontos novos (união e interseção, diferença, De Morgan em conjuntos e em lógica, condicional, quantificadores).

### 1.1.0 · 29/10/2026 · equações, fórum e ícones

**Acrescentado**
- **Bloco Equação** (categoria Texto): fórmulas matemáticas, físicas e químicas escritas em LaTeX e desenhadas pelo KaTeX 0.19.1 (MIT, incluído em `vendor/katex/`). A fórmula fica centralizada em linha própria, dentro de uma **caixa de borda visível**; o **número** fica na extremidade direita da mesma linha, **fora da caixa**, em qualquer formato (`(1)`, `(1.1)`, `Eq. 1`) e editável direto na página. O painel traz botões de estruturas (fração, raiz, potência, somatório, integral, limite…), símbolos gregos e operadores, exemplos prontos e aviso de erro de sintaxe sem travar a aula.
- **Numeração automática**: a primeira equação é (1); cada equação nova na mesma aula recebe o número seguinte da sequência, mantendo o formato do número anterior; todos continuam editáveis, e o botão **Renumerar todas as equações** refaz a sequência.
- A equação entra dentro de **Tópico, Colunas, Acordeão e Linha do tempo**; e o painel do **Parágrafo** ganhou **Inserir equação no cursor**, que divide o parágrafo naquele ponto e coloca a fórmula no meio, em linha própria.
- **Bloco Fórum de discussão** (categoria Interativos): título, pergunta, prazos da postagem inicial e das respostas, regras de participação, critérios de avaliação opcionais, botão que abre o fórum de verdade (Moodle, Padlet, Teams…) em nova aba e **rascunho da mensagem** salvo no navegador do aluno, com contador de palavras e botão de copiar.
- A exportação inclui o KaTeX **só quando a aula tem equação** (arquivo único usa a CDN com SRI; pacotes `.zip`/SCORM levam os arquivos locais). Acessibilidade: a fórmula sai também em MathML (leitores de tela); o verificador avisa equação vazia ou com erro e fórum sem endereço.
- Texto da aula (.txt) e busca de blocos reconhecem os dois blocos novos.

**Corrigido**
- Faltavam os ícones de **Tópico slider**, **Conteúdo externo (iframe)** e **Colunas** na paleta de blocos.

### 1.0.0 · 29/10/2026 · primeira versão de produção

Marca a passagem para produção, com o nome ClassAtelier. Parte do LumeAuthor, do Prof. Luís Lindner; toda a base do editor (blocos, temas, componentes, exportação) vem dele.

**Acrescentado em relação à base**
- Pareamento com o ClassAuthor: receber a semana aberta por ele e **Enviar de volta** (mensagens entre abas com conferência de origem), com **Biblioteca** e **Histórico de versões** locais.
- **Publicação direta no GitHub** (um commit, GitHub Pages) e **Atualizar uma aula já publicada**, mantendo o endereço.
- **Conferência de pacote SCORM** (estrutura, manifesto, comportamento) antes de exportar; exportação em HTML, pacote HTML, SCORM 1.2/2004 e site ZIP.
- Verificação de acessibilidade, visualização em computador, tablet e celular, **Termos e links**, e temas adicionais (14 no total).
- Nome de arquivo `SemanaNN-título-ClassAtelier.json`; botão **Acervo ↗** para o ClassAcervo; instalável como aplicativo (manifesto, sem modo offline).

**Compatibilidade:** projetos e preferências salvos por versões anteriores são migrados ou aceitos na primeira abertura; nenhuma ação é necessária.

**Ainda não verificado:** publicação e atualização contra o repositório real, importação do SCORM em um Moodle real, instalação como aplicativo em aparelhos.

## ClassAcervo

### 1.0.0 · 29/10/2026 · primeira versão de produção

Primeira versão. Administra os cursos publicados no GitHub Pages direto do navegador, falando com a API do GitHub (sem servidor).

- Conexão por conta, repositório, branch e token do GitHub (o token fica só no navegador).
- Abas **Cursos** e **Todos os arquivos**; links das aulas e **Copiar todos os links (lista para o Moodle)**.
- **Renomear/mover**, **Duplicar**, **Excluir** (com confirmação digitando o nome, e exclusão em lote), cada operação em um único commit.
- **Gerar índice do site** em qualquer pasta e **Consertar links do índice** de cursos renomeados.
- Chip do GitHub Pages (liga o Pages se estiver desligado); botão **ClassAtelier ↗**; instalável como aplicativo.

**Ainda não verificado:** as operações foram testadas contra uma simulação da API do GitHub, não contra o repositório real.

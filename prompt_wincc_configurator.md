**PROMPT — WinCC Unified V21 Intelligent License Configurator**  
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANklEQVR4nO3OQQmAABRAsSfYxZo/kC1sYQLPJrCCNxG2BFtmZquOAAD4i3Ot7mr/egIAwGvXA4qzBdC53Vr8AAAAAElFTkSuQmCC)  
**1. RESUMO GERAL DO QUE O SISTEMA FAZ**  
O sistema é um **configurador inteligente de licenças SIEMENS WinCC Unified V21**, projetado para guiar qualquer pessoa — mesmo sem conhecimento técnico de licenciamento Siemens — a especificar corretamente as licenças necessárias para um projeto.  
Atualmente, essa especificação é feita manualmente por um especialista analisando uma planilha de MLFBs (códigos de produto Siemens), o que é um processo lento, suscetível a erros e inacessível para leigos. O configurador elimina essa fricção ao transformar o processo em uma sequência de perguntas guiadas e objetivas.  
**O fluxo do sistema funciona assim:** o usuário responde a uma série de perguntas sobre o seu projeto (tipo de licença, dispositivos, tamanho do sistema, opções adicionais, quantidade, método de entrega), e o sistema monta automaticamente a lista de MLFBs corretos. Ao final, o usuário visualiza uma tabela com todas as licenças especificadas e pode exportá-la para um arquivo .xlsx — pronto para ser usado em um pedido de compra ou proposta comercial.  
**O produto final (output)** é sempre uma tabela Excel com as colunas: Item / Descrição, MLFB, Quantidade e Método de Entrega.  
**Categorias de licença contempladas:**  
- **Engineering (ES):** licenças de engenharia — Basic, Comfort, PC 10k/100k/Max  
- **Runtime (RT):** licenças de execução PC — 150, 500, 1k, 2,5k, 5k, 10k, 50k, 100k, Max  
- **Clientes Operate:** licenças adicionais de acesso ao supervisório — (1), (3), (10), (max)  
- **Options:** Logging Tags, Database Storage, Redundancy, Reporting, Paco, ProDiag, GraphQL Connectivity  
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANElEQVR4nO3OQQmAABRAsaeILbwZ9Fewo0Gs4E2ELcGWmTmqKwAA/uLeqr06v54AAPDa+gAthwNEfGhnhAAAAABJRU5ErkJggg==)  
**2. RESUMO TÉCNICO DA ARQUITETURA**  
O sistema é uma aplicação **100% frontend**, sem backend, banco de dados ou autenticação. Essa decisão é intencional: simplifica o deploy (hospedado gratuitamente na  **Vercel**) e elimina qualquer dependência de servidor.  
**Stack tecnológica:**  
- **React.js** (via Vite) como framework principal  
- **HTML + CSS** com CSS variables como design system  
- **Biblioteca ** **xlsx** ** (SheetJS)** para geração e exportação do arquivo Excel no lado do cliente  
- **Tailwind CSS não é utilizado** — o estilo é feito com CSS-in-JS inline e variáveis CSS customizadas definidas em index.css  
**Estrutura de pastas do projeto:**  
src/  
   components/     → Componentes reutilizáveis (OptionCard, Button, StepIndicator, Tooltip, Hero)  
   steps/          → Um componente por etapa do wizard (Step1..StepN)  
   data/           → Arquivo licenses.js com todos os MLFBs e opções (fonte da verdade do sistema)  
   assets/         → Logo e ícones Siemens  
   App.jsx         → Componente raiz, controla estado global e navegação entre steps  
   index.css       → Design system com variáveis CSS (cores, tipografia, etc.)  
   
**Padrão de estado:** o estado global é mantido em App.jsx via useState e passado por props para cada step. Não há Context API, Redux ou qualquer gerenciador de estado externo.  
**Fonte da verdade dos MLFBs:** todos os códigos de produto ficam centralizados em src/data/licenses.js. Qualquer adição ou correção de MLFB deve ser feita apenas nesse arquivo.  
**Deploy:** o projeto é buildado com vite build e hospedado na Vercel via integração com GitHub. Não requer nenhuma variável de ambiente ou configuração de servidor.  
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANElEQVR4nO3OQQmAABRAsSdYxKY/jbnMIJ7FCt5E2BJsmZmt2gMA4C+Otbqr8+sJAACvXQ85TgYRMv3/cwAAAABJRU5ErkJggg==)  
**3. REQUISITOS VISUAIS E DE UX**  
- **Tema:** dark theme com identidade visual SIEMENS (cores institucionais: verde-água #009999, branco, cinza escuro)  
- **Design:** refinado, moderno, premium — deve transmitir confiança e profissionalismo industrial  
- **Tipografia:** fontes bem escolhidas, tamanho generoso para boa leitura (body mínimo 15px, títulos de step bem legíveis)  
- **Responsividade:** o sistema deve funcionar perfeitamente em  **smartphone, tablet e desktop**. Layout adaptável — em telas pequenas o painel lateral (Hero) some ou colapsa, e os cards de opção se reorganizam em coluna única  
- **Animações:** transições suaves entre steps (fade + leve slide), micro-interações nos cards de seleção  
- **Tooltips:** aparecem ao passar o mouse (desktop) ou ao tocar (mobile) nos ícones de ajuda ⓘ  
- **Acessibilidade:** contraste adequado, elementos clicáveis com área de toque confortável em mobile (mínimo 44px)  
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANUlEQVR4nO3OMQ2AABAAsSNhwgJWEPcbJpnRgQU2QtIq6DIze3UGAMBf3Gu1VcfXEwAAXrseaIkEMIPgIvAAAAAASUVORK5CYII=)  
**4. LÓGICA DO SISTEMA — FLUXO COMPLETO**  
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANUlEQVR4nO3OQQmAABRAsSd4NIGhrOTvaQBrWMGbCFuCLTOzV2cAAPzFvVZbdXw9AQDgtesBhYQEO+64Y8AAAAAASUVORK5CYII=)  
**STEP 1 — Tipo de configuração**  
**Pergunta:** *"O que você deseja configurar?"*  
| | |  
|-|-|  
| **Opção** | **Tooltip** |   
| **Apenas licenças de Engenharia** | A licença de engenharia (ES — Engineering System) é utilizada no computador do engenheiro/programador para desenvolver, configurar e programar projetos WinCC Unified. Ela não executa o projeto em produção. |   
| **Engenharia + Runtime** | Além da licença de engenharia, o Runtime (RT) é a licença instalada no servidor ou PC industrial que hospeda e executa o projeto desenvolvido — é o que roda em produção na planta. |   
   
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANklEQVR4nO3OQQmAABRAsSeYxZw/lVeDGMACBrCCNxG2BFtmZquOAAD4i3Ot7mr/egIAwGvXA6fOBdd+dKAKAAAAAElFTkSuQmCC)  
**STEP 2 — Método de entrega (comum aos dois casos)**  
**Pergunta:** *"Como você deseja receber sua licença?"*  
| | | |  
|-|-|-|  
| **Opção** | **Descrição** | **Observação** |   
| **OSD — Download** | Online Software Delivery. A licença é entregue digitalmente por e-mail. | ⚡ Entrega mais rápida |   
| **Pen Drive** | Mídia física enviada com a licença gravada. | Prazo sujeito à logística de envio |   
   
***Regra global:*** * a escolha do método de entrega define qual coluna de MLFB será usada em * ***todo o restante do fluxo*** * (Download ou Package). A única exceção é a licença de Redundância, que é sempre OSD independentemente desta escolha.*  
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAAM0lEQVR4nO3OMQ0AIAwAwdIgBKl1gjacsGCAiZDcTT9+q6oRETMAAPjF6ify6QYAADdyA9Y0AypN+bdfAAAAAElFTkSuQmCC)  
**CASO 1 — Apenas Engenharia**  
**STEP 3 — Dispositivos a programar**  
**Pergunta:** *"Quais dispositivos você deseja programar?"*  
| | | |  
|-|-|-|  
| **Opção** | **O que programa** | **Tooltip** |   
| **WinCC Unified Basic ES** | IHMs da linha Unified Basic + IHMs da linha Basic | Licença de entrada. Indicada para projetos com painéis de operação de menor porte. |   
| **WinCC Unified Comfort ES** | IHMs Unified Comfort + Comfort + Unified Basic + Basic | Licença intermediária. Cobre toda a linha de painéis Comfort e Basic da Siemens. |   
| **WinCC Unified PC ES V21** | Todos os painéis acima + sistemas de supervisão PC-based | Licença para sistemas SCADA. Permite programar todos os tipos de IHM e também supervisórios rodando em PC. |   
   
**Se WinCC Unified PC ES V21 for selecionado**, exibe sub-seletor de tamanho:  
| | | |  
|-|-|-|  
| **Tamanho** | **Limite** | **Tooltip** |   
| **Pequeno** | até 10.000 Power Tags | Power Tags são as variáveis de processo conectadas ao runtime — cada ponto de dado (temperatura, pressão, status de motor etc.) conta como um tag. Esta licença suporta até 10.000 simultaneamente. |   
| **Médio** | até 100.000 Power Tags | Indicado para plantas industriais com múltiplos controladores e áreas de processo. Suporta até 100.000 tags simultâneos. |   
| **Grande** | Ilimitado | Para grandes instalações industriais ou infraestrutura crítica sem limite definido de pontos de dados. |   
   
**STEP 4 — Quantidade de licenças de engenharia**  
**Pergunta:** *"Quantas licenças de engenharia você deseja?"*  
- Input numérico com botões + e − (mínimo: 1)  
**STEP 5 — Resultado e exportação**  
- Exibe tabela resumo: Item / Descrição | MLFB | Quantidade | Método de Entrega  
- Botão **"Exportar para Excel"** → gera arquivo .xlsx  
- Botão **"Nova configuração"** → reinicia o fluxo  
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANUlEQVR4nO3OMQ2AABAAsSNBCUpfEJ5YGBDBgAU2QtIq6DIzW7UHAMBfHGt1V+fXEwAAXrseHDYF+yOk59sAAAAASUVORK5CYII=)  
**MAPEAMENTO EXPLÍCITO DE MLFBs — Caso 1**  
*Fonte: aba * *"WinCC Unified Engineering"* * → * *"SIMATIC WinCC Unified Engineering System Base Packages"*  
**Se OSD (Download):**  
- Engenharia + OSD + Basic → WinCC Unified Basic ES V21 → 6AV2151-0XA02-5LA5  
- Engenharia + OSD + Comfort → WinCC Unified Comfort ES V21 → 6AV2151-0XB02-5LA5  
- Engenharia + OSD + SCADA Pequeno → WinCC Unified PC (10k) ES V21 → 6AV2153-2FB02-5LA5  
- Engenharia + OSD + SCADA Médio → WinCC Unified PC (100k) ES V21 → 6AV2153-2GB02-5LA5  
- Engenharia + OSD + SCADA Grande → WinCC Unified PC (max.) ES V21 → 6AV2153-0XB02-5LA5  
**Se Pen Drive:**  
- Engenharia + PenDrive + Basic → WinCC Unified Basic ES V21 → 6AV2151-0XA02-5AA5  
- Engenharia + PenDrive + Comfort → WinCC Unified Comfort ES V21 → 6AV2151-0XB02-5AA5  
- Engenharia + PenDrive + SCADA Pequeno → WinCC Unified PC (10k) ES V21 → 6AV2153-2FB02-5AA5  
- Engenharia + PenDrive + SCADA Médio → WinCC Unified PC (100k) ES V21 → 6AV2153-2GB02-5AA5  
- Engenharia + PenDrive + SCADA Grande → WinCC Unified PC (max.) ES V21 → 6AV2153-0XB02-5AA5  
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANklEQVR4nO3OQQmAABRAsSfYxZo/jVEMYQLPJrCCNxG2BFtmZquOAAD4i3Ot7mr/egIAwGvXA4rLBc059ysnAAAAAElFTkSuQmCC)  
**CASO 2 — Engenharia + Runtime**  
**STEPS 3 e 4 — Engenharia (idêntico ao Caso 1)**  
O usuário passa pelos mesmos steps de seleção de dispositivo e quantidade de licenças de engenharia. Os MLFBs gerados são os mesmos do Caso 1. **A diferença é que NÃO há botão de exportar Excel aqui** — o sistema acumula as licenças ES e continua para a configuração de Runtime.  
**STEP 5 — Arquitetura redundante**  
**Pergunta:** *"Você utilizará arquitetura redundante?"*  
- **Não** → segue para o STEP 6 (servidores não redundantes)  
- **Sim** → segue para o STEP 6-R (pares redundantes)  
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANElEQVR4nO3OUQmAABBAsSdYxKbXxlpGEAOIFfwTYUuwZWa2ag8AgL841uquzq8nAAC8dj05VAYO3phhoQAAAABJRU5ErkJggg==)  
**FLUXO NÃO REDUNDANTE**  
***STEP 6 — Número de servidores***  
**Pergunta:** *"Quantos servidores você irá utilizar?"*  
- Input numérico com botões + e − (mínimo: 1)  
- A quantidade define o número de vezes que o loop de configuração de servidor será executado  
***Regra:*** * cada servidor é configurado individualmente. O loop abaixo (STEPS 7 a 9) se repete para cada servidor.*  
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANUlEQVR4nO3OMQ2AABAAsSNhYMMAKlD4OzrxgQU2QtIq6DIzR3UFAMBf3Gu1VefXEwAAXtsfSqADWz4G/HUAAAAASUVORK5CYII=)  
***LOOP POR SERVIDOR (repetido N vezes — um para cada servidor)***  
**STEP 7 — Licença Runtime (Power Tags)**  
**Pergunta:** *"Selecione o número de Power Tags para o Servidor [N]"*  
Tooltip geral: *"Power Tags são as variáveis de processo conectadas ao runtime. O número de tags define o tamanho máximo do projeto que poderá ser executado neste servidor."*  
| | | | |  
|-|-|-|-|  
| **Opção** | **Licença** | **MLFB OSD** | **MLFB Pen Drive** |   
| **WinCC Unified PC (150) RT** | WinCC Unified PC (150) RT | 6AV2154-3DB02-5LA0 | 6AV2154-3DB02-5AA0 |   
| **WinCC Unified PC (500) RT** | WinCC Unified PC (500) RT | 6AV2154-1EB02-5LA0 | 6AV2154-1EB02-5AA0 |   
| **WinCC Unified PC (1k) RT** | WinCC Unified PC (1k) RT | 6AV2154-2EB02-5LA0 | 6AV2154-2EB02-5AA0 |   
| **WinCC Unified PC (2,5k) RT** | WinCC Unified PC (2,5k) RT | 6AV2154-2MB02-5LA0 | 6AV2154-2MB02-5AA0 |   
| **WinCC Unified PC (5k) RT** | WinCC Unified PC (5k) RT | 6AV2154-1FB02-5LA0 | 6AV2154-1FB02-5AA0 |   
| **WinCC Unified PC (10k) RT** | WinCC Unified PC (10k) RT | 6AV2154-2FB02-5LA0 | 6AV2154-2FB02-5AA0 |   
| **WinCC Unified PC (50k) RT** | WinCC Unified PC (50k) RT | 6AV2154-1GB02-5LA0 | 6AV2154-1GB02-5AA0 |   
| **WinCC Unified PC (100k) RT** | WinCC Unified PC (100k) RT | 6AV2154-2GB02-5LA0 | 6AV2154-2GB02-5AA0 |   
| **WinCC Unified PC (max.) RT** | WinCC Unified PC (max.) RT | 6AV2154-0XB02-5LA0 | 6AV2154-0XB02-5AA0 |   
   
***Importante:*** * cada licença RT já inclui * ***1 cliente Operate*** * e * ***1 cliente Monitor*** * gratuitamente.*  
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANElEQVR4nO3OMQ0AIAwAwZIgBKnVgjN8dGDBABMhuZt+/JaZIyJmAADwi9VP1NMNAABu1AaU3AUhiyfJeAAAAABJRU5ErkJggg==)  
**STEP 8 — Clientes Operate adicionais**  
**Pergunta:** *"Quantos clientes de operação deseja para o Servidor [N]?"*  
Tooltip: *"A licença RT selecionada já inclui 1 cliente Operate (visualiza e atua no supervisório) e 1 cliente Monitor (somente visualização). Informe aqui o número total de clientes Operate que deseja — se informar 1, nenhuma licença adicional será gerada."*  
Opções: input numérico + opção especial **"Ilimitado"** (desativa o input).  
**Regra de cálculo — Melhor combinação de licenças:**  
O sistema calcula as licenças adicionais necessárias para (N clientes informado - 1) usando a combinação mais econômica possível com as denominações disponíveis: **(1)**,  **(3)**,  **(10)** e  **(max)**. Algoritmo: usar a maior denominação possível (greedy), da maior para a menor.  
**Mapeamento explícito (clientes extras = total informado - 1):**  
| | |  
|-|-|  
| **Clientes extras** | **Licenças adicionais geradas** |   
| 0 (total = 1) | Nenhuma licença adicional |   
| 1 (total = 2) | 1x Client Operate (1) |   
| 2 (total = 3) | 2x Client Operate (1) |   
| 3 (total = 4) | 1x Client Operate (3) |   
| 4 (total = 5) | 1x Client Operate (3) + 1x Client Operate (1) |   
| 5 (total = 6) | 1x Client Operate (3) + 2x Client Operate (1) |   
| 6 (total = 7) | 2x Client Operate (3) |   
| 7 (total = 8) | 2x Client Operate (3) + 1x Client Operate (1) |   
| 8 (total = 9) | 2x Client Operate (3) + 2x Client Operate (1) |   
| 9 (total = 10) | 3x Client Operate (3) |   
| 10 (total = 11) | 1x Client Operate (10) |   
| 11 (total = 12) | 1x Client Operate (10) + 1x Client Operate (1) |   
| ... | continua o padrão greedy |   
| Ilimitado | 1x Client Operate (max pro RT server) |   
   
**MLFBs dos Clientes Operate:**  
| | | |  
|-|-|-|  
| **Licença** | **MLFB OSD** | **MLFB Pen Drive** |   
| WinCC Unified Client Operate (1) | 6AV2157-1JW00-0LB0 | 6AV2157-1JW00-0AB0 |   
| WinCC Unified Client Operate (3) | 6AV2157-3JW00-0LB0 | 6AV2157-3JW00-0AB0 |   
| WinCC Unified Client Operate (10) | 6AV2157-2CW00-0LB0 | 6AV2157-2CW00-0AB0 |   
| WinCC Unified Client Operate (max pro RT server) | 6AV2157-0XW00-0LB0 | 6AV2157-0XW00-0AB0 |   
   
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANUlEQVR4nO3OQQmAABRAsSeYxKS/kJkED6bwYAVvImwJtszMVu0BAPAXx1rd1fn1BACA164HHDwF+DpPyKwAAAAASUVORK5CYII=)  
**STEP 9 — Opcionais do Servidor [N]**  
Os opcionais abaixo são configurados individualmente para cada servidor. O filtro de entrega (OSD ou Pen Drive) se aplica a todos. Cada opcional é sempre **1 unidade por servidor**.  
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANElEQVR4nO3OMQ0AIAwAwZIgBKnVgjN8dGDBABMhuZt+/JaZIyJmAADwi9VP1NMNAABu1AaU3AUhiyfJeAAAAABJRU5ErkJggg==)  
**Opcional 1 — Logging de Tags**  
*"Deseja armazenar tags do processo para historiadores ou análise histórica?"*  
- **Não** → próximo opcional  
- **Sim** → seleciona faixa:  
| | | | |  
|-|-|-|-|  
| **Faixa** | **Licença** | **MLFB OSD** | **MLFB Pen Drive** |   
| 100 tags | WinCC Unified Logging Tags (100) | 6AV2157-2DA00-0LB0 | 6AV2157-2DA00-0AB0 |   
| 500 tags | WinCC Unified Logging Tags (500) | 6AV2157-1EA00-0LB0 | 6AV2157-1EA00-0AB0 |   
| 1.000 tags | WinCC Unified Logging Tags (1000) | 6AV2157-2EA00-0LB0 | 6AV2157-2EA00-0AB0 |   
| 5.000 tags | WinCC Unified Logging Tags (5000) | 6AV2157-1FA00-0LB0 | 6AV2157-1FA00-0AB0 |   
| 10.000 tags | WinCC Unified Logging Tags (10000) | 6AV2157-2FA00-0LB0 | 6AV2157-2FA00-0AB0 |   
| 30.000 tags | WinCC Unified Logging Tags (30000) | 6AV2157-6FA00-0LB0 | 6AV2157-6FA00-0AB0 |   
   
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANUlEQVR4nO3OMQ2AABAAsSNhwgJe0PYTKpnRgQU2QtIq6DIze3UGAMBf3Gu1VcfXEwAAXrseaIEEMYtKmi4AAAAASUVORK5CYII=)  
**Opcional 2 — Database Storage (SQL Server)**  
*"Deseja armazenar os dados em SQL Server? Recomendado quando o número de tags armazenadas for maior que 5.000. Por padrão, o WinCC Unified utiliza SQLite nativo — para maior robustez e escalabilidade, é necessária esta licença adicional."*  
| | | | |  
|-|-|-|-|  
| **Resposta** | **Licença** | **MLFB OSD** | **MLFB Pen Drive** |   
| Sim | WinCC Unified Database Storage V21 | 6AV2154-0BS02-5LA0 | 6AV2154-0BS02-5AA0 |   
| Não | — | — | — |   
   
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANklEQVR4nO3OQQmAABRAsScYxpg/h5VMYARvRrCCNxG2BFtmZquOAAD4i3Ot7mr/egIAwGvXA224BcUMk6pDAAAAAElFTkSuQmCC)  
**Opcional 3 — Reporting**  
*"Deseja adicionar licença para geração automática de relatórios de processo?"*  
| | | | |  
|-|-|-|-|  
| **Resposta** | **Licença** | **MLFB OSD** | **MLFB Pen Drive** |   
| Sim | WinCC Unified Report Execution | 6AV2157-0BQ02-5LB0 | 6AV2157-0BQ02-5AB0 |   
| Não | — | — | — |   
   
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAAMUlEQVR4nO3WAQkAIBAEsBPMYs4PZhMDWMAA5njYUmxU1UqyAwBAF2cmeZE4AIBO7gentgXapSWpbgAAAABJRU5ErkJggg==)  
**Opcional 4 — Paco (Controle de Parâmetros)**  
*"Deseja adicionar licença de controle de parâmetros? Permite a criação de receitas e configurações operacionais do processo."*  
| | | | |  
|-|-|-|-|  
| **Resposta** | **Licença** | **MLFB OSD** | **MLFB Pen Drive** |   
| Sim | WinCC Unified Paco | 6AV2154-0BP02-5LB0 | 6AV2154-0BP02-5AB0 |   
| Não | — | — | — |   
   
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANUlEQVR4nO3OQQmAABRAsSfYxKK/kJXEkyE8WcGbCFuCLTOzVXsAAPzFsVZ3dX4cAQDgvesB/vEF9H9odtUAAAAASUVORK5CYII=)  
**Opcional 5 — ProDiag**  
*"Deseja adicionar licença ProDiag? Sistema de diagnóstico inteligente de falhas integrado com o TIA Portal."*  
| | | | |  
|-|-|-|-|  
| **Resposta** | **Licença** | **MLFB OSD** | **MLFB Pen Drive** |   
| Sim | WinCC Unified ProDiag | 6AV2157-0BD02-5LB0 | 6AV2157-0BD02-5AB0 |   
| Não | — | — | — |   
   
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAAM0lEQVR4nO3OMQ0AIAwAwZKQ6kBqjSAOJywYYCIkd9OP36pqRMQMAAB+sfqJfLoBAMCN3NYoAzBA+QG0AAAAAElFTkSuQmCC)  
**Opcional 6 — Connectivity GraphQL**  
*"Deseja adicionar licença para acesso a dados históricos via API GraphQL? Facilita integração com sistemas externos como Power BI, Tableau, entre outros."*  
| | | | |  
|-|-|-|-|  
| **Resposta** | **Licença** | **MLFB OSD** | **MLFB Pen Drive** |   
| Sim | WinCC Unified Connectivity GraphQL Logged Data | 6AV2157-1GK02-5LB0 | 6AV2157-1GK02-5AB0 |   
| Não | — | — | — |   
   
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANUlEQVR4nO3OQQmAABRAsSd4EKxgBjP+Asa0hxW8ibAl2DIzR3UFAMBf3Gu1VefXEwAAXtsfSqwDVbgKngwAAAAASUVORK5CYII=)  
*Após configurar todos os opcionais do Servidor [N], se houver mais servidores, o loop retorna ao STEP 7 para o próximo servidor. Quando todos os servidores forem configurados, segue para o STEP Final.*  
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANUlEQVR4nO3OMQ2AABAAsSNhZscVjnidKEAGFtgISaugy8zs1RkAAH9xr9VWHV9PAAB47XoAor8EPg1yCpUAAAAASUVORK5CYII=)  
**FLUXO REDUNDANTE**  
***STEP 6-R — Número de pares redundantes***  
**Pergunta:** *"Quantos pares de servidores redundantes você deseja?"*  
- Input numérico com botões + e − (mínimo: 1)  
***Conceito:*** * em arquitetura redundante, cada "par" é composto por 2 servidores idênticos. O usuário configura o par * ***uma única vez*** * e o sistema multiplica automaticamente todas as licenças por 2 na especificação final.*  
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANklEQVR4nO3OMQ2AABAAsSPBCj5fFgpQwYwEZiywEZJWQZeZ2ao9AAD+4lyruzq+ngAA8Nr1AMTRBeEgNK9YAAAAAElFTkSuQmCC)  
***LOOP POR PAR REDUNDANTE (repetido N vezes)***  
O usuário configura cada par exatamente como um servidor único (STEPS 7, 8 e 9 acima — Power Tags, Clientes Operate e Opcionais).  
**Regra de multiplicação:** ao gerar a especificação final,  **todas as licenças do par são multiplicadas por 2** (RT, clientes Operate adicionais e todos os opcionais).  
**Exemplo concreto:**  
*Par configurado com: RT 10k + 5 clientes Operate + Logging 1.000 tags + Reporting*  
*Sistema especifica:*  
- *2x * *WinCC Unified PC (10k) RT*  
- *Clientes extras = 4 → melhor combinação: * *1x(3) + 1x(1)* * → multiplicado por 2 = * *2x Client Operate (3) + 2x Client Operate (1)*  
- *2x * *WinCC Unified Logging Tags (1000)*  
- *2x * *WinCC Unified Report Execution*  
- ***1x*** *WinCC Unified Redundancy* * → * *6AV2157-0BR02-5LB0* * ← * ***sempre OSD, sempre 1 por par, nunca multiplicado***  
**MLFB da licença de Redundância:**  
| | | |  
|-|-|-|  
| **Licença** | **MLFB** | **Observação** |   
| WinCC Unified Redundancy | 6AV2157-0BR02-5LB0 | Somente OSD. Sem versão Pen Drive. 1 unidade por par. |   
   
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANUlEQVR4nO3OQQmAABRAsSd49m4tA8nPaQJjWMGbCFuCLTOzV2cAAPzFvVZbdXw9AQDgtesBorcEPwOKyvQAAAAASUVORK5CYII=)  
**STEP FINAL — Resultado e exportação (Caso 2)**  
Exibe tabela completa com **todas** as licenças acumuladas: ES + RT + Clientes + Opcionais (+ Redundância, se aplicável), agrupadas por servidor/par.  
Colunas: Item / Descrição | MLFB | Quantidade | Método de Entrega  
- Botão **"Exportar para Excel"** → gera arquivo WinCC_Unified_Configurator.xlsx  
- Botão **"Nova configuração"** → reinicia o fluxo do zero  

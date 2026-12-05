# CaMendes — Landing Page de Natal

Landing page promocional da **CaMendes**, criada para apresentar produtos de marca própria, despertar interesse e transformar visitas em conversas com potenciais clientes. A campanha usa o Natal como tema visual e comercial, enquanto o contato pelo WhatsApp funciona como caminho para tirar dúvidas, consultar produtos e combinar agendamentos.

## Objetivos

- Apresentar a marca e sua coleção de produtos de forma acolhedora e profissional.
- Destacar categorias de presentes e cuidados para facilitar a descoberta dos produtos.
- Incentivar pedidos e consultas sobre disponibilidade, entrega e personalização.
- Gerar contatos e pedidos de agendamento por meio do WhatsApp.

> **Agendamentos:** nesta versão, o agendamento é iniciado pelo WhatsApp. Não há integração com calendário, disponibilidade em tempo real, pagamentos ou sistema de pedidos.

## Conceito visual e paleta

A direção visual combina referências de Natal clássico com uma apresentação elegante de beleza e autocuidado. O verde cria uma base natural e acolhedora; o vermelho remete à celebração e destaca chamadas importantes; o dourado acrescenta sensação de cuidado e valor percebido. O fundo em creme suaviza o contraste e mantém o conteúdo confortável para leitura.

| Cor | Código | Aplicação |
| --- | --- | --- |
| Verde natalino | `#1e5631` | Áreas de marca, fundos e elementos de navegação |
| Verde profundo | `#153f30` | Fundos escuros e rodapé |
| Vermelho | `#8b0000` | Destaques, ênfases e chamada de contato |
| Dourado | `#d4af37` | Ornamentos, detalhes e botões |
| Creme | `#faf7ed` | Fundo principal |
| Branco quente | `#fffdf7` | Cartões e áreas claras |

Alguns códigos da paleta recebida estavam em formato hexadecimal inválido. Para manter a intenção da referência, foram adotados tons válidos de vermelho, verde e dourado.

## Estrutura da página

1. **Cabeçalho:** marca CaMendes e navegação pelas seções.
2. **Apresentação principal:** mensagem da campanha e acesso à coleção.
3. **Presentes e produtos:** cartões para cuidados capilares, beleza, presentes para quem ama pets e kits CaMendes.
4. **Experiência da marca:** benefícios e atendimento próximo.
5. **Perguntas frequentes:** respostas sobre compra, personalização, entrega e disponibilidade.
6. **Contato:** convite para conversar pelo WhatsApp e consultar produtos ou agendamentos.
7. **Rodapé:** identidade da marca e atalhos para redes sociais.

## Interações

- Menu compacto abre e fecha em telas menores; também pode ser fechado com `Escape`.
- As perguntas frequentes podem ser expandidas nativamente pelo navegador.
- A seleção de um cartão de produto personaliza a mensagem preparada para o WhatsApp.
- O ano do rodapé é preenchido automaticamente.
- Links externos são abertos com proteção contra acesso à página de origem.

## Tecnologias

- HTML5 semântico.
- CSS3 responsivo, com variáveis de cor, layouts adaptáveis e suporte a preferência por movimento reduzido.
- JavaScript sem dependências ou etapa de compilação.
- Fontes Playfair Display e DM Sans carregadas do Google Fonts.
- Fotografias dos cartões carregadas do Unsplash.

## Como visualizar

Abra `index.html` diretamente no navegador ou inicie um servidor local na pasta do projeto:

```bash
python3 -m http.server 8000
```

Depois, acesse <http://localhost:8000>.

## Configurações para publicação

Antes de divulgar a página, substitua os links genéricos pelas informações oficiais da CaMendes:

- **WhatsApp:** configure o número com código do país e DDD no link `https://wa.me/` em `index.html` e na montagem do link de produto em `script.js`. O formato esperado é `https://wa.me/55DDDNUMERO`, sem espaços ou símbolos.
- **Redes sociais:** atualize os destinos do Instagram, TikTok e Facebook no rodapé de `index.html` para os perfis oficiais.
- **Catálogo:** revise nomes, categorias, fotos, descrições, preços, disponibilidade e condições de entrega conforme os produtos reais da marca.
- **Agendamentos:** informe quais serviços podem ser agendados e como funcionam horários, local e confirmação. Para reserva automática, será necessária uma integração com agenda ou sistema de agendamento.

Os endereços de WhatsApp e redes sociais atualmente são genéricos, pois os contatos oficiais não foram fornecidos. Imagens e fontes remotas também dependem de conexão com a internet.

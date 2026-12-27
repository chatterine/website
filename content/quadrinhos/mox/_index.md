---
# =====================================================================
#  PÁGINA PRINCIPAL DO QUADRINHO "MOX"  (endereço: /quadrinhos/mox/)
#  Tudo que aparece nesta página se edita AQUI. A lista de quadrinhos e o
#  link do "Último quadrinho" são montados sozinhos a partir dos arquivos
#  .md que ficam nesta mesma pasta (001.md, 002.md, ...).
# =====================================================================
title: "Mox, o Engenheiro Tradutor"
type: "webcomic"            # <- não mexa: faz esta pasta usar o layout de quadrinho
cascade:
  styles: ["default", "lightbox", "comics", "mox"]
  type: "webcomic"          # <- idem, vale para todos os quadrinhos desta pasta

# Frase curta (aparece na página /quadrinhos/ e na prévia do link em redes sociais)
description: "O Mox é um tradutor jovem e, no entanto, bem-qualificado. Dois doutorados, seis idiomas... E ele mal ganha o salário mínimo."

# Quadrinho original em que o Mox se baseia (opcional). Aparece abaixo da descrição
# e também é usado nos quadrinhos que não tiverem o próprio "original_url".
original_url: "https://mox.ingenierotraductor.com/"
original_title: "Mox"

# Ordem da lista de quadrinhos: "asc" = do primeiro para o último | "desc" = do último para o primeiro
archive_order: "asc"

# ---------------------------------------------------------------------
#  PERSONAGENS
#  Cada personagem é um bloco que começa com "- name:". Para adicionar outro,
#  copie um bloco inteiro e cole embaixo. Campos vazios ("") não aparecem.
#
#    name:         nome (obrigatório)
#    image:        imagem do personagem (opcional). Coloque o arquivo em
#                  statichttps://file.garden/azFTPBUitZW_LnHh/Quadrinhos/Mox/ e escreva "https://file.garden/azFTPBUitZW_LnHh/Quadrinhos/Mox/arquivo.png"
#    role:         papel na história (protagonista, vilão, ...)
#    age:          idade
#    species:      espécie
#    description:  texto livre (aceita Markdown: **negrito**, *itálico*, [link](url))
#    extra:        campos extras à vontade; cada um tem "label" (nome do campo) e "value" (valor)
# ---------------------------------------------------------------------
characters:
  - name: "Mox"
    image: "https://file.garden/azFTPBUitZW_LnHh/Quadrinhos/Mox/mox.jpg"
    description: "**Mox**, o *ingeniero traductor*, é o personagem principal."
  - name: "Lena"
    image: "https://file.garden/azFTPBUitZW_LnHh/Quadrinhos/Mox/lena.jpg"
    description: "A **Lena** é a namorada do Mox. O amor dela é maior do que qualquer palavra. Ela nunca irá entender o motivo pelo qual todos os projetos de tradução são urgentes, e ela tenta convencer o Mox de que realmente há um mundo fora do computador dele."
  - name: "Calvo"
    image: "https://file.garden/azFTPBUitZW_LnHh/Quadrinhos/Mox/calvo.jpg"
    description: "O **Calvo** é um tradutor experiente que se converteu ao lado sombrio. Acredita-se que ele seja um linguista excelente que opta por usar o Google Tradutor. Ele se diverte cobrando preços abusivos (se é que um conceito assim existe). Cada uma de suas palavras vale 0.96 USD!"
  - name: "Pam"
    image: "https://file.garden/azFTPBUitZW_LnHh/Quadrinhos/Mox/pam.jpg"
    description: "**Pam**, a **PM do mal**, é uma Project Manager em uma agência de tradução grande. Um dos passa-tempos dela é torturar tradutores freelancer só pela diversão. Há inúmeros clones dela espalhados pelo globo..."
  - name: "Bill"
    image: "https://file.garden/azFTPBUitZW_LnHh/Quadrinhos/Mox/bill.jpg"
    description: '**Bill**, o **cliente direto**, é o supervisor de um departamento em uma companhia transnacional. Ele acha que os tradutores são "pessoas que sabem falar línguas." Afinal, ele teve algumas aulinhas de francês no ensino básico, então se sente confortável criticando o seu trabalho.'
  - name: "Mina e Laranja"
    image: "https://file.garden/azFTPBUitZW_LnHh/Quadrinhos/Mox/mina_and_orange.jpg"
    description: 'Freelancers frequentemente possuem animais de estimação. Estes bichos são os únicos caras sanos no mundo. Seus donos provavelmente ficariam surpresos ao perceberem que são capazes de ler os pensamentos dos seus bichinhos...'
  - name: "Crados"
    description: '**Crados** é a ferramenta de tradução assistida por computadores mais amplamente utilizada no universo do Mox. O Crados é pesado, complexo e bugado. Qualquer semelhança com ferramentas CAT existentes é mera coincidência.'
styles: ["default", "lightbox", "comics", "mox"]
---

## Disclaimer

*Esta tradução deste webcomic é distribuída gratuitamente como uma "carta de amor" de uma fã da obra para outros fãs. Caso queira apoiar o autor original do quadrinho, Alejandro Moreno-Ramos, sugiro fortemente que visite o site original e compre um dos livros dele: https://mox.ingenierotraductor.com/p/book.html*
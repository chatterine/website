---
# Novo quadrinho. Crie com:  hugo new quadrinhos/mox/004.md
# (o número do nome do arquivo vira o "number" automaticamente; confira se está certo)
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
number: {{ .File.ContentBaseName | strings.TrimLeft "0" | default "0" | int }}
date: {{ dateFormat "2006-01-02" .Date }}
# imagem: coloque o arquivo em static/images/quadrinhos/mox/ e escreva o caminho aqui
image: "/images/quadrinhos/mox/{{ .File.ContentBaseName }}.png"
# image_alt: "Descrição da imagem (opcional)"
# link do quadrinho ORIGINAL em que este se baseia (se vazio, usa o original_url do _index.md)
original_url: ""
draft: false
---

Escreva aqui o recadinho que aparece embaixo do título (aceita Markdown).

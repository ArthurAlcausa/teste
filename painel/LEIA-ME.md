# Site Juliana Choairy Arquitetura

Site estático: não precisa instalar nem compilar nada. Basta hospedar esta pasta.

## Atualizar
Quase tudo o que muda fica em **`dados.js`**, com explicação ao lado de cada linha:
WhatsApp, e-mail, cidade, CAU, formação, retrato, Instagram, serviços e etapas.
O que estiver vazio não aparece no site.

- **WhatsApp:** com o número preenchido, o botão de contato passa a abrir o WhatsApp com a mensagem pronta. Sem ele, abre o Instagram e copia a mensagem.
- **Retrato:** coloque a foto em `img/` e escreva o caminho em `retrato`.
- **Trocar uma imagem:** salve a nova com o mesmo nome em `img/` (WebP, até 300 KB). A sala tem três versões (`sala`, `sala-m`, `sala-v` para celular em pé) a casa e a noite, duas (`casa`, `casa-m`, `noite`, `noite-m`).
- **Frases:** estão em `index.html`.

## Antes de colocar no ar
1. Preencher `dados.js` e confirmar serviços e etapas com a Juliana.
2. Em `index.html`, trocar `img/compartilhar.jpg` pelo endereço completo (`https://dominio/img/compartilhar.jpg`), senão a prévia do link não aparece no WhatsApp.
3. Os ambientes são conceituais, criados em computador, e o site diz isso. Ao trocar por fotos de obras reais, retire as duas notas "Imagens conceituais".

## Arquivos
`logo.js` cuida da abertura e da joia, `maquete.js` da planta que vira casa, `pagina.js` do restante, `estilo.css` da aparência.
`img/logo/`, `img/maq/` e `img/joia/` guardam os quadros das animações: não renomeie.

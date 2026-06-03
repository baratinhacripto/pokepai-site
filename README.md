# PokéPai TCG

Site público da coleção Pokémon TCG da família — lista de procura + catálogo ilustrado.

- **`/`** — Lista de procura (406 cartas que estamos atrás)
- **`/nossas-cartas`** — Catálogo ilustrado da coleção (458 cartas · 493 cópias)

Negocia pelo Insta: [@pokepaitcg](https://www.instagram.com/pokepaitcg/)

---

## Stack
HTML estático + JS vanilla. Sem build. Deploy direto na Vercel.

## Estrutura
```
/
├── index.html             # lista de procura (homepage)
├── wishlist-data.js
├── nossas-cartas/
│   ├── index.html         # catálogo ilustrado
│   ├── catalog-data.js
│   ├── set-map.js
│   └── img/               # 413 scans WebP (~18 MB)
├── vercel.json
└── README.md
```

## Dev local
```bash
python -m http.server 4000
# acessar http://localhost:4000/
```

## Atualizar cartas
Dados em `wishlist-data.js` e `nossas-cartas/catalog-data.js`. Edição manual + commit + push → Vercel redeploy automático.

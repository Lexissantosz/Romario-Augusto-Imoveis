# Romário Augusto | Protótipo imobiliário

**Versão 0.2.0** — demonstração visual de site desktop, site mobile e aplicativo Android.

## Executar localmente

O projeto é HTML/CSS/JavaScript estático, sem instalação de dependências. Abra `dist/index.html` no navegador ou sirva a pasta `dist` com um servidor estático:

```bash
python -m http.server 8080 --directory dist
```

Acesse `http://localhost:8080`.

## Estrutura

- `dist/index.html`: interface e lógica do protótipo.
- `dist/assets/properties.png`: imagens arquitetônicas ilustrativas.
- `dist/assets/brand/simbolo-romario-augusto.png`: símbolo geométrico dourado.
- `dist/assets/brand/assinatura-romario-augusto.png`: assinatura manuscrita branca.
- `dist/assets/brand/chave-dourada.png`: ícone da chave dourada.

Os três elementos da identidade foram recriados em PNG com transparência a partir da referência visual fornecida; o original oficial de alta resolução pode substituí-los posteriormente.

## Demonstração

O catálogo, a pesquisa, os favoritos, o histórico, os agendamentos, a avaliação e o financiamento são simulados; os dados permanecem localmente no navegador. Não existe integração real com imóveis, corretor, WhatsApp, bancos ou backend. O aplicativo Android é uma visualização web, ainda sem APK.

As fotografias são ilustrativas e os dados dos anúncios não confirmam disponibilidade comercial. O projeto destina-se à avaliação privada.

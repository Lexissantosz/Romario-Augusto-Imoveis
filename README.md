# Romário Augusto | Protótipo imobiliário

**Versão 0.3.0** — demonstração visual de site desktop, site mobile e aplicativo Android.

## Demonstração online

https://lexissantosz.github.io/Romario-Augusto-Imoveis/

## Executar localmente

O projeto é HTML/CSS/JavaScript estático, sem instalação de dependências. Abra `dist/index.html` no navegador ou sirva a pasta `dist` com um servidor estático:

```bash
python -m http.server 8080 --directory dist
```

Acesse `http://localhost:8080`.

## Estrutura

- `dist/index.html`: interface e lógica do protótipo.
- `dist/assistant.js`: assistente conversacional de regras locais e integração de abertura do WhatsApp.
- `dist/assistant.css`: interface responsiva de atendimento.
- `dist/assets/properties.png`: imagens arquitetônicas ilustrativas.
- `dist/assets/brand/simbolo-romario-augusto.png`: símbolo geométrico dourado.
- `dist/assets/brand/assinatura-romario-augusto.png`: assinatura manuscrita branca.
- `dist/assets/brand/chave-dourada.png`: ícone da chave dourada.

Os três elementos da identidade foram recriados em PNG com transparência a partir da referência visual fornecida; o original oficial de alta resolução pode substituí-los posteriormente.

## Demonstração

O catálogo, a pesquisa, os favoritos, o histórico, os agendamentos, a avaliação e o financiamento são simulados; os dados permanecem localmente no navegador. O assistente interpreta intenções e filtros por regras no navegador, sem modelo de linguagem remoto; não envia dados externos. O botão WhatsApp abre uma conversa no número comercial fornecido para a demonstração, com mensagem inicial editável. O envio depende do visitante. Não existe integração real com catálogo, agenda, bancos ou backend. O aplicativo Android é uma visualização web, ainda sem APK.

As fotografias são ilustrativas e os dados dos anúncios não confirmam disponibilidade comercial. O projeto destina-se à avaliação, mesmo quando publicado como demonstração pública.

# Consulta Canônica de CEPs de Divinópolis - MG & Guia UEMG Divinópolis

Landing page desenvolvida como atividade prática de **Programação 2** do curso de **Bacharelado em Sistemas de Informação** (2º Período) da **Universidade do Estado de Minas Gerais (UEMG) — Unidade Carangola**, atendendo à unidade designada de **Divinópolis — MG**.

## Funcionalidades
- **Busca Reativa (Autocomplete):** Filtra logradouros, bairros, complementos e CEPs a partir de 3 caracteres digitados, com suporte à navegação por teclado (`↑`, `↓`, `Enter`, `Esc`).
- **Base Local JSON + Fallback:** Carrega `./data/ceps.json` via `Fetch API` e possui base embarcada para funcionar mesmo ao abrir o `index.html` diretamente no navegador (`file://`).
- **Destaque Visual no CEP & Cópia Rápida:** Exibe o CEP em alto contraste com botão para copiar para a área de transferência.
- **Guia Institucional da Unidade Divinópolis da UEMG:**
  - Formas de ingresso (Vestibular próprio, SiSU, vagas remanescentes e EaD UAB/CAPES) e política de cotas (45% baixa renda/escola pública, 5% PcD — Lei Estadual nº 22.570 e 20% Inclusão Regional).
  - Oferta de pós-graduação e pesquisa pelo **CIEPP** (Mestrado em Biociências e Saúde Humana e especializações).
  - Infraestrutura do campus na Av. Paraná (SiBi, laboratórios, **Sepsi** no Bloco 5 e NAE/PEAES).
  - Tabela completa com setores, blocos/salas, horários de atendimento, e-mails e WhatsApp.

## Estrutura de Pastas
```text
cep-divinopolis-uemg/
├── index.html
├── README.md
├── atualizar_ceps_viacep.py
├── css/
│   └── styles.css
├── js/
│   └── app.js
├── data/
│   └── ceps.json
├── img/        # Coloque aqui Logo sistemas.png, logo_uemg_2.jpg e Desenvolvedo Antônio.jpeg
└── assets/     # Coloque aqui hero-cidade.jpg
```

## Autor
**Antônio Theodoro Da Cunha Netto**  
- GitHub: [AntonioNett0Ti](https://github.com/AntonioNett0Ti)  
- LinkedIn: [Perfil](https://lnkd.in/p/djSkmKTE)

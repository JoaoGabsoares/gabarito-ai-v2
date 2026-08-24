# 🦉 Gabarito.AI V2 — Workspace Minimalista & Cérebro IA para Concursos

> **Gabarito.AI V2** é um aplicativo desktop e web *Local-First* projetado para concurseiros de alta performance (Receita Federal, TCU, Carreiras Jurídicas e Fiscais). Unifica leitura imersiva de PDFs doutrinários, simuladores de questões da FGV/Cebraspe, Caderno de Erros inteligente, 5 metodologias de ciclos de estudo validadas e mentoria com **Google Gemini 3.5 Flash Lite & 3.7 Flash**.

---

## 🏛️ Os 4 Pilares de Alta Eficiência

```
+-------------------------------------------------------------------------------+
|                                GABARITO.AI V2                                 |
+-------------------+-------------------+-------------------+-------------------+
| 📖 1. ESTUDO      | 🎯 2. TREINO       | ⚡ 3. REVISÃO      | 📊 4. ESTRATÉGIA  |
| Leitor PDF Studio | Simulador Questões| Caderno de Erros  | 5 Ciclos Validados|
| Grifos Translúcidos| Active Recall Card| Repetição Espaçada| Meirelles, Anki,  |
| HUD Flutuante IA  | Auto-Envio Erros  | Heatmap Calendário| 4 Etapas Diárias  |
+-------------------+-------------------+-------------------+-------------------+
```

### 📖 Pilar 1: Estudo & Doutrina Digital
- **Visualizador em Livro Aberto:** Renderização com DPI de alta definição via PDF.js v4 com camadas de texto interativas.
- **Grifos Ópticos Translúcidos:** Realce óptico com `mix-blend-mode` que preserva 100% da nitidez das letras (🟡 Amarelo, 🔵 Azul, 🟢 Verde, 🟣 Roxo, 🔴 Vermelho).
- **HUD Flutuante Escuro:** Surge instantaneamente sobre a seleção com troca rápida de cores, ferramenta de notas e acionamento do Mentor IA.
- **AI Study Assistant Lateral:** Gera notas de resumo automáticas (*AI Summary Notes*) e perguntas de recuperação ativa (*Active Recall Prompts*).
- **Barra de Navegação Flutuante:** Pílula inferior centralizada com paginação rápida (`← 34 / 35 →`) e ferramenta de busca.

### 🎯 Pilar 2: Treino & Simulador Ativo
- **Interface Focada:** Alternativas A-E em botões arredondados com badge de seleção e feedback visual imediato.
- **Card Active Recall:** Explicações conceituais estruturadas com mnemônicos práticos (ex: mnemônico PDC para tipos de controle).
- **Auto-Envio de Erros:** Questões erradas são catalogadas imediatamente no Caderno de Erros com justificativa da banca.
- **Barra de Navegação Inferior:** Controle de sessão com `Previous Question`, barra de progresso central e `Finish Session`.

### ⚡ Pilar 3: Revisão Ativa & Caderno de Erros
- **Superação Sistemática de Falhas:** Catalogação automática de pegadinhas e exceções de lei seca.
- **Repetição Espaçada:** Algoritmo SM-2 para priorizar questões erradas recentes até o domínio completo.
- **Heatmap de Revisão Espaçada:** Calendário mensal estilo GitHub indicando o volume de revisões pendentes e realizadas.

### 📊 Pilar 4: Estratégia & Os 5 Ciclos de Estudo Validados
O Gabarito.AI V2 possui um motor parametrizável que permite alternar dinamicamente entre os **5 modelos metodológicos mais eficientes para concursos**:

1. **🔄 1. Clássico Proporcional por Blocos (Alexandre Meirelles):** Rotação contínua em blocos de 60 a 90 minutos ponderados pelo peso no edital e dificuldade individual, sem amarras a dias fixos da semana.
2. **📈 2. Contínuo com Revisão Espaçada Periódica (D+1, D+7, D+30):** Avanço no conteúdo novo com agendamento automático de revisões ativas baseadas na Curva de Ebbinghaus.
3. **🗂️ 3. Grupos de Revisão Cumulativa via Questões (Diogo Moreira):** Distribuição de aulas concluídas em Grupos rotativos (A, B, C, D) para baterias de questões sem abandonar módulos iniciais.
4. **⏱️ 4. Sessão Integrada de 4 Etapas Diárias:** Cada bloco diário segue 4 tempos estruturados:
   - *1. Aquecimento (15 min):* Flashcards / Anki SM-2.
   - *2. Estudo Teórico Ativo (50 min):* Leitura focada de PDF com grifos.
   - *3. Prática Intensiva (40 min):* Bateria de questões com justificativa mental.
   - *4. Metacognição (15 min):* Registro cirúrgico no Caderno de Erros (+50 XP de bônus).
5. **🎯 5. Maturação Progressiva (Pré ao Pós-Edital):** Transição estruturada de 3 fases (Fase 1: Tronco Básico ➡️ Fase 2: Inserção Progressiva ➡️ Fase 3: Pós-Edital em alta rotação).

---

## 🤖 Matriz de Inteligência Artificial Gemini

```mermaid
graph TD
    UserRequest[Solicitação de IA no Gabarito.AI V2] --> ConnectionCheck{Conexão com a Internet?}
    
    ConnectionCheck -->|Não / Offline| OfflineEngine[SQLite Local: Resumo Instantâneo e Gabarito Estruturado]
    ConnectionCheck -->|Sim / Online| Router{Tipo de Solicitação}
    
    Router -->|Dúvida Rápida no PDF / Resumo| LiteAI[Gemini 3.5 Flash Lite - Ultra Rápido]
    Router -->|Redação Discursiva / Jurisprudência| DeepAI[Gemini 3.7 Flash - Raciocínio Profundo]
    
    LiteAI --> OutputFormat[Formato Notion Workspace Limpo]
    DeepAI --> OutputFormat
    OfflineEngine --> OutputFormat
```

- **⚡ Gemini 3.5 Flash Lite:** Respostas ultrarrápidas (< 1s) para esclarecimento de artigos, prazos e conceitos durante a leitura.
- **🧠 Gemini 3.7 Flash:** Raciocínio profundo, resolução de casos práticos e correção de discursivas.
- **🛡️ 100% Offline-First:** Caso o concurseiro esteja sem internet (sala de estudos, avião, biblioteca), o SQLite local responde instantaneamente sem travar a interface.

---

## 💻 Como Executar

### Pré-requisitos
- Node.js 18+ instalado.

### 1. Instalação das Dependências
```bash
cd "/home/joao/Área de trabalho/GABARITO_AI_V2"
npm install
```

### 2. Iniciar como Aplicativo Desktop Nativo (Linux/Windows)
```bash
npm run desktop
```

### 3. Iniciar no Navegador Web
```bash
npm run dev
```

---

## 🧪 Bateria de Testes e Auditoria de Erros (Full QA Suite)

O projeto conta com uma suíte de testes de 16 módulos cobrindo Segurança, Design Tokens, Sincronização SQLite, Roteador de IA e os 5 Ciclos.

```bash
# Executar a bateria de testes:
npm test

# Executar auditoria geral (Tipagem TypeScript + Testes + Build de Produção):
npm run check:all
```

---

## 📁 Estrutura de Diretórios

```
GABARITO_AI_V2/
├── conteudo_pdfs_estudo/  # Acervo local de apostilas em PDF
├── electron/              # Processo principal e preload do Desktop Shell
│   ├── main.cjs
│   └── preload.cjs
├── server/                # Backend embutido Express + SQLite
│   ├── data/              # Armazenamento local persistente (v2_store.json)
│   ├── database.js        # Engine dos 5 Ciclos, Grifos, Questões e Usuário
│   └── index.js           # API REST e Roteador de IA Gemini
├── src/                   # Frontend React 19 + Tailwind v4
│   ├── api/client.ts      # Cliente de integração REST
│   ├── components/        # Sidebar Notion, Titlebar e Mobile Bottom Nav
│   ├── features/          # Os 4 Pilares + Workspace e Dashboard
│   │   ├── dashboard/     # Bento Grid de Métricas e Heatmap
│   │   ├── estrategia/    # Painel dos 5 Ciclos de Estudo
│   │   ├── estudo/        # Leitor Imersivo com HUD Flutuante
│   │   ├── revisao/       # Caderno de Erros
│   │   ├── treino/        # Simulador de Questões com Active Recall
│   │   └── workspace/     # Visão Geral do Ciclo Diário e Tarefas
│   ├── styles/            # Tokens do Design System Notion
│   └── types/             # Interfaces TypeScript
├── tests/                 # Suíte completa de testes automatizados
│   └── v2_full_qa_suite.test.js
└── package.json
```

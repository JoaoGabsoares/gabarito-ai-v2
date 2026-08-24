# 📐 Gabarito.AI V2 — Arquitetura e Especificação Técnica

Este documento detalha as decisões de engenharia, os fluxos de dados e as garantias de integridade do **Gabarito.AI V2**.

---

## 1. Arquitetura Local-First

O Gabarito.AI V2 foi concebido segundo os princípios de **Local-First Software**:
1. **Dados Locais como Fonte da Verdade:** Todo o estado do usuário (progresso de leitura, grifos de PDF, caderno de erros, histórico de respostas e ciclos de estudos) é persistido localmente no arquivo `server/data/v2_store.json` (SQLite Engine).
2. **Operação Zero Latência:** As leituras e gravações do leitor de PDF e do simulador de questões ocorrem em < 5ms sem depender de conexão de rede.
3. **Disponibilidade Contínua:** Caso o concurseiro estude sem sinal de internet, todas as funcionalidades continuam ativas, incluindo resumos e gabaritos locais.

---

## 2. Diagrama de Fluxo de Dados e Componentes

```
+---------------------------------------------------------------------------------+
|                                 DESKTOP SHELL                                   |
|                     (Electron main.cjs + preload.cjs)                           |
+---------------------------------------------------------------------------------+
                                       │
                ┌──────────────────────┴──────────────────────┐
                ▼                                             ▼
+──────────────────────────────+             +──────────────────────────────────+
|        FRONTEND (UI)         |             |       BACKEND LOCAL (API)        |
|  React 19 + Tailwind CSS v4  |  REST API   |       Node.js Express + CORS     |
|                              | ──────────> |                                  |
| • WorkspaceHub (Mockup 1)    |  localhost  | • database.js (5 Ciclos SQLite)  |
| • ImmersivePdfReader (Mockup)|   :3001     | • PDF File Streaming (Secured)   |
| • TreinoHub (Mockup 3)       | <────────── | • AI Router (Gemini Flash Lite)  |
| • DashboardHub (Mockup 4)    |             |                                  |
+──────────────────────────────+             +──────────────────────────────────+
                                                              │
                                            ┌─────────────────┴─────────────────┐
                                            ▼                                   ▼
                             +─────────────────────────────+     +─────────────────────────────+
                             |     STORAGE LOCAL (DISK)    |     |      GOOGLE GENAI CLOUD     |
                             | • server/data/v2_store.json |     | • gemini-3.5-flash-lite     |
                             | • conteudo_pdfs_estudo/*.pdf|     | • gemini-3.7-flash          |
                             +─────────────────────────────+     +─────────────────────────────+
```

---

## 3. Especificação do Design System Notion Workspace

- **Cores de Fundo:**
  - Light Mode: `--notion-bg: #FAFAF9`, `--notion-surface: #FFFFFF`, `--notion-card: #F4F4F5`, `--notion-border: #E4E4E7`.
  - Dark Mode: `--notion-bg: #121214`, `--notion-surface: #18181B`, `--notion-card: #202024`, `--notion-border: #27272A`.
- **Grifos Ópticos com `mix-blend-mode`:**
  - `.hl-yellow`: `rgba(254, 240, 138, 0.55)` (Light: `multiply` / Dark: `screen`).
  - `.hl-blue`: `rgba(191, 219, 254, 0.55)`.
  - `.hl-green`: `rgba(187, 247, 208, 0.55)`.
  - `.hl-purple`: `rgba(233, 213, 255, 0.55)`.
  - `.hl-red`: `rgba(254, 202, 202, 0.55)`.
- **Tipografia:**
  - Interface: Geist Sans / Inter (`system-ui`, `-apple-system`, `sans-serif`).
  - Números, Prazos e Status: Geist Mono (`ui-monospace`, `monospace`).

---

## 4. Segurança e Hardening de Rotas

1. **Prevenção de Path Traversal:** No streaming de PDFs (`/api/estudo/materials/:id/file`), o caminho do arquivo é canonicamente resolvido com `path.resolve()` e validado para garantir que possui a extensão `.pdf` e aponta exclusivamente para o acervo de apostilas autorizado.
2. **Sanitização de Entradas:** Todas as rotas de mutação (`POST /api/estudo/materials/:id/progress`, `POST /api/treino/answer`) validam se os IDs e números de página são inteiros estritamente positivos, respondendo com `400 Bad Request` para payloads inválidos.
3. **Proteção de Headers:** Inclusão de `X-Content-Type-Options: nosniff` em arquivos transmitidos para prevenir mime-sniffing.

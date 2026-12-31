import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const PROJECT_ROOT = path.resolve(__dirname, '..');

function resolveWritableDataDir() {
  const preferred = path.join(__dirname, 'data');
  try {
    if (!fs.existsSync(preferred)) {
      fs.mkdirSync(preferred, { recursive: true });
    }
    const probe = path.join(preferred, '.write_probe');
    fs.writeFileSync(probe, 'ok', 'utf8');
    fs.unlinkSync(probe);
    return preferred;
  } catch {
    const fallback = '/tmp/gabarito_bacen_data';
    if (!fs.existsSync(fallback)) {
      fs.mkdirSync(fallback, { recursive: true });
    }
    return fallback;
  }
}

export const DATA_DIR = resolveWritableDataDir();
const DB_FILE = path.join(DATA_DIR, 'v2_store.json');
export const BACEN_CAREER_ID = 'bacen_2027';
export const BACEN_EXAM_DATE = '2027-04-11';

// Catálogo exclusivo BACEN 2027 — Edital nº 01/2026 (Perfil 3: Inteligência de Dados · RJ)
export const CAREERS_CATALOG = {
  bacen_2027: {
    id: 'bacen_2027',
    name: '🏛️ BACEN 2027 — Auditor (Perfil 3: Inteligência de Dados)',
    shortName: 'BACEN 2027 · Dados (RJ)',
    role: 'Auditor do Banco Central • Perfil 3: Inteligência de Dados (RJ)',
    banca: 'FGV',
    edital: 'Edital nº 01/2026',
    location: 'Rio de Janeiro/RJ (5 vagas · 3 AC · 75 discursivas)',
    examDate: BACEN_EXAM_DATE,
    totalQuestions: 90,
    subjects: [
      // Wave 1 — Núcleo Duro (6 matérias)
      {
        id: 'b4_estat',
        code: 'B4',
        module: 'Específicos',
        name: 'B4 · Probabilidade, Estatística & Econometria',
        weight: '10 questões • Prioridade #1 (Zero → FGV) • Discursiva',
        questions: 10,
        level: 'Zero',
        strategy: '3x/sem 05h–06h30 · Escada Obrigatória do Zero',
        color: '#ef4444',
        wave: 1
      },
      {
        id: 'b1_dados',
        code: 'B1',
        module: 'Específicos',
        name: 'B1 · Arquitetura, Modelagem & Bancos de Dados (SQL)',
        weight: '10 questões • Maior ROI + Discursiva',
        questions: 10,
        level: 'Básico',
        strategy: 'CTEs, Window Functions, Star/Snowflake, Lakehouse/Data Mesh',
        color: '#3b82f6',
        wave: 1
      },
      {
        id: 'b6_ml_ia',
        code: 'B6',
        module: 'Específicos',
        name: 'B6 · Machine Learning, Ciência de Dados & IA (LLMs/RAG)',
        weight: '8 questões • Prioridade #2 + Discursiva',
        questions: 8,
        level: 'Pouco',
        strategy: 'Métricas desbalanceadas, Data Leakage, RAG, Agentes, SHAP, MLOps',
        color: '#8b5cf6',
        wave: 1
      },
      {
        id: 'b3_eng',
        code: 'B3',
        module: 'Específicos',
        name: 'B3 · Engenharia, Integração & Processamento de Dados',
        weight: '8 questões • ETL/ELT, Spark, Kafka, Airflow',
        questions: 8,
        level: 'Básico',
        strategy: 'Spark vs Hadoop, Parquet, Airflow DAGs, Kafka, Cloud',
        color: '#06b6d4',
        wave: 1
      },
      {
        id: 'g_port',
        code: 'G1',
        module: 'Gerais',
        name: 'Língua Portuguesa (FGV)',
        weight: '10 questões • Eliminatório / Crítico FGV',
        questions: 10,
        level: 'Médio',
        strategy: '15–20 questões FGV/sem · Morfologia, Coesão e Reescrita',
        color: '#2563eb',
        wave: 1
      },
      {
        id: 'b7_gov',
        code: 'B7',
        module: 'Específicos',
        name: 'B7 · Governança (DAMA), Qualidade, LGPD & IA Responsável',
        weight: '6 questões • Chave na Discursiva',
        questions: 6,
        level: 'Básico',
        strategy: 'DAMA-DMBOK, Data Owner/Steward, LGPD setor público, Fairness',
        color: '#10b981',
        wave: 1
      },
      // Wave 2 — Apoio & Gerais (6 matérias)
      {
        id: 'b2_prog',
        code: 'B2',
        module: 'Específicos',
        name: 'B2 · Programação & Eng. de Software (Python, Git, Docker)',
        weight: '6 questões • Estudo Reverso (poda em R)',
        questions: 6,
        level: 'Ok',
        strategy: 'Questões FGV Pandas/Sklearn, Git/Docker/K8s; poda em R',
        color: '#f59e0b',
        wave: 2
      },
      {
        id: 'b5_bi',
        code: 'B5',
        module: 'Específicos',
        name: 'B5 · Análise, BI & Visualização (Power BI, DAX, KPIs)',
        weight: '6 questões • Pontos diretos FGV',
        questions: 6,
        level: 'Básico',
        strategy: 'Medidas vs Colunas Calculadas, CALCULATE, Storytelling',
        color: '#ec4899',
        wave: 2
      },
      {
        id: 'b8_decisao',
        code: 'B8',
        module: 'Específicos',
        name: 'B8 · Inteligência de Decisão & Setor Público',
        weight: '6 questões • Conceitual / SFN',
        questions: 6,
        level: 'Básico',
        strategy: 'Eficácia/Eficiência/Efetividade, Pesquisa Operacional, Políticas Públicas',
        color: '#14b8a6',
        wave: 2
      },
      {
        id: 'g_leg',
        code: 'G4',
        module: 'Gerais',
        name: 'Legislação & Ética (Leis 8.112, 8.429, 12.846)',
        weight: '6 questões • Edital curto, ROI máximo',
        questions: 6,
        level: 'Básico',
        strategy: 'Lei seca + casinhos FGV (exigência de dolo Lei 14.230/21)',
        color: '#6366f1',
        wave: 2
      },
      {
        id: 'g_ing',
        code: 'G2',
        module: 'Gerais',
        name: 'Língua Inglesa Técnica (FGV)',
        weight: '8 questões • Pontos baratos (mirar 6–7/8)',
        questions: 8,
        level: 'Básico+',
        strategy: '1–2 textos FGV/sem + vocabulário técnico no metrô',
        color: '#64748b',
        wave: 2
      },
      {
        id: 'g_rlm',
        code: 'G3',
        module: 'Gerais',
        name: 'Raciocínio Lógico-Matemático (RLM)',
        weight: '6 questões • Overlap com B4',
        questions: 6,
        level: 'Básico',
        strategy: 'Baterias curtas de 30 min FGV',
        color: '#d97706',
        wave: 2
      }
    ],
    redacao_info: {
      title: '✍️ Prova Discursiva FGV · BACEN Perfil 3',
      description: '2 questões técnicas de Conhecimentos Específicos (20 pts cada = 40 pts · 30,8% da prova), até 30 linhas cada, divididas em itens (a, b, c, d). Mínimo de 10 pts em cada questão.',
      banca: 'FGV',
      themes: [
        {
          id: 'red_bacen_1',
          title: 'Detecção de Fraudes no Pix: Classes Desbalanceadas, Métricas, SHAP e LGPD',
          area: 'B6 + B7 · ML & Governança',
          expectedKeypoints: [
            '(a) Por que a acurácia global engana em fraudes raras (< 1%) e priorização de Recall, Precision, F1 e PR-AUC',
            '(b) Comparação técnica entre SMOTE (dentro do fold para evitar data leakage), Undersampling e Class Weights',
            '(c) Explicabilidade pós-hoc com SHAP (valores de Shapley globais/locais) vs LIME vs Feature Importance',
            '(d) Adequação à LGPD no setor público (arts. 7º/23, minimização, pseudonimização/anonimização, vedação a CPF/nome como features)'
          ]
        },
        {
          id: 'red_bacen_2',
          title: 'Arquitetura de RAG sobre Normativos do SFN/CMN e Segurança em Nuvem (IaaS/PaaS)',
          area: 'B6 + B7 · IA Generativa & Segurança',
          expectedKeypoints: [
            '(a) Correção de chunking excessivo/sem overlap e redução de ruído no top-k com chunk_size adequado, overlap e reranking',
            '(b) Impacto de k alto na janela de contexto ("lost in the middle"), custo de tokens, latência e alucinação',
            '(c) Estratégias de grounding com citações verificáveis, avaliação de RAG e guardrails contra prompt injection',
            '(d) Modelo de responsabilidade compartilhada em nuvem (IaaS/PaaS): criptografia, IAM/menor privilégio, logs e mascaramento de dados sigilosos'
          ]
        },
        {
          id: 'red_bacen_3',
          title: 'Migração para Lakehouse & Data Mesh com Kafka, Spark, Airflow e DAMA-DMBOK',
          area: 'B1 + B3 + B7 · Arquitetura & Engenharia',
          expectedKeypoints: [
            '(a) Diferenciação entre DW legado, Data Lake, Lakehouse (Delta/Iceberg + ACID) e Data Mesh (domínios, dados como produto)',
            '(b) Pipeline híbrido: ingestão streaming via Kafka (tópicos/partições/consumer groups), processamento Spark (lazy evaluation, Parquet) e orquestração Airflow (DAGs idempotentes)',
            '(c) Dimensões de qualidade de dados DAMA-DMBOK (completude, acurácia, consistência, unicidade, tempestividade, validade)',
            '(d) Papéis de governança (Data Owner vs Data Steward) e linhagem/catálogo de dados'
          ]
        },
        {
          id: 'red_bacen_4',
          title: 'Inferência Causal na Avaliação de Política Regulatória do Bacen (Open Finance / Juros)',
          area: 'B4 + B8 · Econometria & Decisão',
          expectedKeypoints: [
            '(a) Por que correlação/regressão simples sofre de viés de seleção/endogeneidade sem experimento randomizado (RCT)',
            '(b) Escolha e funcionamento de Diferenças-em-Diferenças (DiD), Propensity Score Matching (PSM) ou RDD',
            '(c) Premissas críticas identificadoras: tendências paralelas (DiD), suporte comum/ignorabilidade (PSM) ou continuidade no cutoff (RDD)',
            '(d) Tradução do impacto estimado em indicadores de eficácia, eficiência e efetividade de política pública'
          ]
        },
        {
          id: 'red_bacen_5',
          title: 'Modelagem Dimensional (Star Schema + SCD) e Auditoria Analítica com SQL',
          area: 'B1 · Modelagem & SQL Avançado',
          expectedKeypoints: [
            '(a) Projeto de Star Schema para transações financeiras (Tabela Fato de grão atômico + Dimensões Cliente, Instituição, Tempo, Canal)',
            '(b) Tratamento de alterações cadastrais com SCD Tipo 1 (sobrescrita), Tipo 2 (histórico com vigência/flag) e Tipo 3 (coluna anterior)',
            '(c) Consulta SQL analítica usando CTE (WITH) + Window Functions (ROW_NUMBER/RANK/LAG/SUM OVER PARTITION BY ORDER BY)',
            '(d) Otimização de desempenho em larga escala: particionamento por data, índices B-tree/colunares e estatísticas do otimizador'
          ]
        }
      ]
    }
  }
};

export const DEFAULT_GOLD_STANDARD_ESSAYS = [
  {
    id: 'gold_bacen_1',
    career_id: BACEN_CAREER_ID,
    theme_id: 'red_bacen_1',
    title: 'Detecção de Fraudes no Pix: Classes Desbalanceadas, Métricas, SHAP e LGPD',
    area: 'B6 + B7 · ML & Governança',
    banca: 'FGV',
    score: '20/20 · 100/100 (Padrão FGV)',
    author_type: 'Checklist Técnico FGV · Estilo TJ-RJ 2026 (CD)',
    essay_text: `(a) Em detecção de fraudes no Pix (classe positiva rara, < 1%), a acurácia global é enganosa: um classificador trivial que prediz "legítima" para todas as transações atinge > 99% de acurácia com zero detecção. Devem-se priorizar Recall (sensibilidade para não perder fraudes), Precision (reduzir bloqueios indevidos de clientes legítimos), F1-Score e, sobretudo, a PR-AUC (Precision-Recall AUC), mais informativa que a ROC-AUC sob desbalanceamento severo.

(b) Para mitigar o desbalanceamento sem vazamento de dados (data leakage), a técnica deve ocorrer exclusivamente dentro do conjunto de treino (em cada fold da validação cruzada). O SMOTE gera amostras sintéticas por interpolação entre vizinhos da classe minoritária; o Undersampling reduz a classe majoritária (risco de perda de informação); já Class Weights penalizam erros na classe minoritária diretamente na função de perda, preservando a distribuição original e evitando inflar a base.

(c) Para explicabilidade (XAI), o SHAP fundamenta-se nos valores de Shapley da teoria dos jogos, oferecendo atribuições consistentes, aditivas e exatas em escopo local (por transação bloqueada) e global. O LIME aproxima o modelo localmente via modelo substituto linear, podendo apresentar instabilidade entre execuções. A Feature Importance nativa indica apenas relevância global agregada, sem explicar a direção do efeito em cada caso.

(d) Sob a LGPD (Lei nº 13.709/2018), incluir identificadores diretos como CPF e nome do usuário como features viola os princípios da necessidade/minimização (art. 6º, III) e da segurança/prevenção, elevando o risco de discriminação indireta e reidentificação. No setor público, o tratamento dispensa consentimento quando amparado em execução de políticas públicas ou obrigação legal (arts. 7º e 23), exigindo pseudonimização/anonimização, transparência e revisão de decisões automatizadas (art. 20).`,
    structure_breakdown: [
      { paragraph: 1, type: 'Introdução / Tese', text: '(a) Em detecção de fraudes no Pix (classe positiva rara, < 1%), a acurácia global é enganosa...', explanation: 'Responde ao item (a) direto ao ponto, definindo paradoxo da acurácia e indicando PR-AUC, F1, Precision e Recall.' },
      { paragraph: 2, type: 'Desenvolvimento 1', text: '(b) Para mitigar o desbalanceamento sem vazamento de dados (data leakage)...', explanation: 'Item (b): compara SMOTE, Undersampling e Class Weights reforçando o ajuste estrito dentro do fold de treino.' },
      { paragraph: 3, type: 'Desenvolvimento 2', text: '(c) Para explicabilidade (XAI), o SHAP fundamenta-se nos valores de Shapley...', explanation: 'Item (c): diferencia SHAP (local/global consistente), LIME (surrogate local instável) e Feature Importance.' },
      { paragraph: 4, type: 'Conclusão / Remédio', text: '(d) Sob a LGPD (Lei nº 13.709/2018), incluir identificadores diretos como CPF...', explanation: 'Item (d): conecta minimização, arts. 7º/23/20 da LGPD, anonimização vs pseudonimização e fairness.' }
    ],
    legal_citations: ['PR-AUC vs ROC-AUC', 'SMOTE / Class Weights (sem data leakage)', 'SHAP vs LIME', 'LGPD (arts. 6º III, 7º, 20 e 23)'],
    gold_tips: [
      'Responda explicitamente com rótulos (a), (b), (c), (d) — a correção FGV é por checklist.',
      'Nunca esqueça de avisar que SMOTE/scaler devem rodar APENAS no fold de treino (anti-leakage).',
      'Cite a dispensa de consentimento no setor público com base nos arts. 7º e 23 da LGPD.'
    ]
  },
  {
    id: 'gold_bacen_2',
    career_id: BACEN_CAREER_ID,
    theme_id: 'red_bacen_2',
    title: 'Arquitetura de RAG sobre Normativos do SFN/CMN e Segurança em Nuvem (IaaS/PaaS)',
    area: 'B6 + B7 · IA Generativa & Segurança',
    banca: 'FGV',
    score: '20/20 · 100/100 (Padrão FGV)',
    author_type: 'Checklist Técnico FGV · Estilo TJ-RJ 2026 (IA)',
    essay_text: `(a) Em um sistema RAG sobre normativos do SFN/CMN, utilizar chunk_size excessivo (ex.: 5.000 tokens) com chunk_overlap=0 dilui a semântica do embedding e quebra artigos ou parágrafos no meio. Deve-se adotar segmentação estrutural por artigo/seção (chunk_size entre 300 e 800 tokens) com overlap de 10% a 20% para preservar continuidade normativa, além de busca híbrida (vetorial por cosseno + BM25 lexical para números de resoluções) seguida de reranking (cross-encoder).

(b) Recuperar k elevado (ex.: k=15) insere trechos irrelevantes na janela de contexto do LLM, agravando o fenômeno "lost in the middle", aumentando latência, custo de tokens e risco de alucinação ou mistura de normativos revogados. A correção consiste em reduzir top-k (ex.: k=3 a 5 após reranking) e filtrar metadados de vigência e órgão emissor antes da geração.

(c) Para garantir grounding e segurança, o prompt de sistema deve impor resposta estritamente baseada nos trechos recuperados, com citação verificável do normativo/artigo e recusa explícita quando não houver evidência. Devem-se aplicar guardrails contra prompt injection (sanitização de entrada, separação entre instruções e contexto recuperado), DLP para bloquear PII/sigilo e avaliação contínua (fidelidade, relevância do contexto e taxa de alucinação).

(d) No modelo de responsabilidade compartilhada em nuvem (IaaS/PaaS), cabem ao Banco Central: (1) gestão de identidades e acessos (IAM, MFA e menor privilégio); (2) criptografia dos dados em trânsito e em repouso com gestão própria de chaves (KMS/BYOK) e proteção dos embeddings; e (3) configuração de rede/segurança lógica (isolamento VPC, logs de auditoria e patching do sistema operacional em IaaS).`,
    structure_breakdown: [
      { paragraph: 1, type: 'Introdução / Tese', text: '(a) Em um sistema RAG sobre normativos do SFN/CMN, utilizar chunk_size excessivo...', explanation: 'Corrige chunking, overlap e introduz busca híbrida + reranking.' },
      { paragraph: 2, type: 'Desenvolvimento 1', text: '(b) Recuperar k elevado (ex.: k=15) insere trechos irrelevantes...', explanation: 'Explica impacto de k alto na janela de contexto ("lost in the middle"), custo e metadados de vigência.' },
      { paragraph: 3, type: 'Desenvolvimento 2', text: '(c) Para garantir grounding e segurança, o prompt de sistema deve impor...', explanation: 'Grounding, citações, guardrails contra prompt injection e métricas de avaliação RAG.' },
      { paragraph: 4, type: 'Conclusão / Remédio', text: '(d) No modelo de responsabilidade compartilhada em nuvem...', explanation: 'Lista 3 responsabilidades concretas do cliente em IaaS/PaaS para dados sigilosos.' }
    ],
    legal_citations: ['chunk_size / chunk_overlap', 'Busca Híbrida (BM25 + Vetorial) + Reranking', 'Grounding & Prompt Injection', 'Responsabilidade Compartilhada IaaS (IAM, KMS, Logs)'],
    gold_tips: [
      'Use exatamente os termos chunking, overlap, top-k, reranking, grounding e "lost in the middle".',
      'Lembre de citar metadados de vigência para evitar que o RAG cite resolução revogada do CMN.',
      'Em IaaS, o provedor protege A nuvem; o órgão protege o que está NA nuvem.'
    ]
  },
  {
    id: 'gold_bacen_3',
    career_id: BACEN_CAREER_ID,
    theme_id: 'red_bacen_3',
    title: 'Migração para Lakehouse & Data Mesh com Kafka, Spark, Airflow e DAMA-DMBOK',
    area: 'B1 + B3 + B7 · Arquitetura & Engenharia',
    banca: 'FGV',
    score: '20/20 · 100/100 (Padrão FGV)',
    author_type: 'Espelho Técnico FGV · Blocos 1, 3 e 7',
    essay_text: `(a) O Data Warehouse (DW) impõe esquema na escrita (schema-on-write), ideal para BI estruturado, porém custoso para dados semi/não estruturados. O Data Lake adota schema-on-read sobre armazenamento de objetos, elevando flexibilidade, mas sujeito a virar "data swamp" sem governança. O Lakehouse unifica ambos adicionando camadas de metadados abertas (Delta Lake/Iceberg) com transações ACID, versionamento e performance SQL diretamente no lake. Já o Data Mesh é abordagem sociotécnica descentralizada: domínios tratam dados como produto, com infraestrutura self-service e governança federada.

(b) A arquitetura híbrida combina ingestão em streaming via Apache Kafka (tópicos particionados com múltiplos consumer groups para escalabilidade e desacoplamento) e processamento distribuído em Apache Spark (execução in-memory, lazy evaluation e minimização de shuffle), gravando em formato colunar compactado Parquet (camadas Bronze/Silver/Gold). O Apache Airflow orquestra pipelines batch por meio de DAGs idempotentes, retries controlados e alertas de SLA.

(c) Conforme o DAMA-DMBOK, a qualidade deve ser monitorada continuamente nas seis dimensões essenciais: completude (ausência de nulos críticos), acurácia (aderência à realidade), consistência (coerência entre sistemas), unicidade (sem duplicidade de chaves), tempestividade (disponibilidade no prazo regulatório) e validade (aderência a formatos e domínios).

(d) Na governança federada, o Data Owner detém responsabilidade executiva, aprova acessos e define regras de negócio do domínio; o Data Steward operacionaliza catálogo, dicionário, qualidade e linhagem de ponta a ponta (lineage), assegurando rastreabilidade auditável dos relatórios do Banco Central.`,
    structure_breakdown: [
      { paragraph: 1, type: 'Introdução / Tese', text: '(a) O Data Warehouse (DW) impõe esquema na escrita...', explanation: 'Compara com precisão DW, Data Lake, Lakehouse (ACID/Delta/Iceberg) e Data Mesh.' },
      { paragraph: 2, type: 'Desenvolvimento 1', text: '(b) A arquitetura híbrida combina ingestão em streaming via Apache Kafka...', explanation: 'Integra Kafka, Spark (in-memory, lazy evaluation, Parquet) e Airflow (DAGs idempotentes).' },
      { paragraph: 3, type: 'Desenvolvimento 2', text: '(c) Conforme o DAMA-DMBOK, a qualidade deve ser monitorada...', explanation: 'Enumera e define as 6 dimensões de qualidade DAMA-DMBOK.' },
      { paragraph: 4, type: 'Conclusão / Remédio', text: '(d) Na governança federada, o Data Owner detém responsabilidade executiva...', explanation: 'Diferencia Data Owner vs Data Steward e destaca linhagem auditável.' }
    ],
    legal_citations: ['Lakehouse (ACID / Delta / Iceberg)', 'Data Mesh (4 princípios)', 'Kafka / Spark (lazy evaluation, Parquet) / Airflow (idempotência)', 'DAMA-DMBOK (Data Owner vs Steward)'],
    gold_tips: [
      'Destaque que Data Mesh é paradigma organizacional/sociotécnico, não apenas software.',
      'No Spark, sempre cite execução em memória, lazy evaluation e minimização de shuffle.',
      'Diferencie com nitidez Data Owner (executivo/negócio) de Data Steward (operacional/qualidade).'
    ]
  },
  {
    id: 'gold_bacen_4',
    career_id: BACEN_CAREER_ID,
    theme_id: 'red_bacen_4',
    title: 'Inferência Causal na Avaliação de Política Regulatória do Bacen (Open Finance / Juros)',
    area: 'B4 + B8 · Econometria & Decisão',
    banca: 'FGV',
    score: '20/20 · 100/100 (Padrão FGV)',
    author_type: 'Espelho Técnico FGV · Blocos 4 e 8',
    essay_text: `(a) Sem um experimento aleatório controlado (RCT), comparar diretamente instituições aderentes e não aderentes ao Open Finance via regressão MQO simples gera viés de seleção e endogeneidade: bancos mais digitais já possuem maior crescimento de crédito e menor inadimplência por fatores não observáveis, confundindo correlação com causalidade.

(b) Entre os métodos quase-experimentais, recomendam-se: (i) Diferenças-em-Diferenças (DiD), explorando dados em painel antes e após a norma para eliminar efeitos fixos não observáveis constantes no tempo; (ii) Propensity Score Matching (PSM), pareando tratados e controles com probabilidade semelhante de adesão com base em covariáveis observáveis; ou (iii) Regressão em Descontinuidade (RDD), quando a regra regulatória impõe um limiar objetivo (cutoff) de porte ou capitalização.

(c) As premissas identificadoras são cruciais: no DiD exige-se a hipótese de tendências paralelas (verificada visual e estatisticamente em períodos pré-tratamento via event-study/placebo), além da ausência de efeitos de antecipação ou spillover (SUTVA). No PSM exigem-se ignorabilidade condicional (não há confundidores não observados) e suporte comum. No RDD exige-se continuidade das variáveis de resultado potenciais no cutoff e ausência de manipulação precisa da running variable.

(d) Para apoiar a tomada de decisão pública, o efeito causal estimado (ATT/LATE) deve ser traduzido nos 3 Es: eficácia (atingimento da meta regulatória, ex.: aumento da portabilidade), eficiência (benefício gerado frente ao custo de conformidade) e efetividade (impacto final sustentável no bem-estar do consumidor e na concorrência do SFN).`,
    structure_breakdown: [
      { paragraph: 1, type: 'Introdução / Tese', text: '(a) Sem um experimento aleatório controlado (RCT)...', explanation: 'Define viés de seleção e endogeneidade na avaliação observacional.' },
      { paragraph: 2, type: 'Desenvolvimento 1', text: '(b) Entre os métodos quase-experimentais, recomendam-se...', explanation: 'Apresenta DiD, PSM e RDD ajustados a cenários reais do Bacen.' },
      { paragraph: 3, type: 'Desenvolvimento 2', text: '(c) As premissas identificadoras são cruciais...', explanation: 'Cita tendências paralelas (DiD), suporte comum (PSM) e continuidade no cutoff (RDD).' },
      { paragraph: 4, type: 'Conclusão / Remédio', text: '(d) Para apoiar a tomada de decisão pública...', explanation: 'Conecta o efeito causal aos indicadores de eficácia, eficiência e efetividade.' }
    ],
    legal_citations: ['Viés de Seleção & Endogeneidade', 'DiD (Tendências Paralelas)', 'PSM (Suporte Comum) & RDD (Cutoff)', 'Eficácia, Eficiência e Efetividade'],
    gold_tips: [
      'Em DiD, citar "tendências paralelas" e "teste de placebo / event-study" garante ponto cheio.',
      'Lembre que RDD identifica efeito local (LATE) próximo ao limiar regulatório.',
      'Feche sempre ligando estatística à decisão de política pública (3 Es).'
    ]
  },
  {
    id: 'gold_bacen_5',
    career_id: BACEN_CAREER_ID,
    theme_id: 'red_bacen_5',
    title: 'Modelagem Dimensional (Star Schema + SCD) e Auditoria Analítica com SQL',
    area: 'B1 · Modelagem & SQL Avançado',
    banca: 'FGV',
    score: '20/20 · 100/100 (Padrão FGV)',
    author_type: 'Espelho Técnico FGV · Estilo CVM 2024 / AL-GO 2026',
    essay_text: `(a) No Star Schema para auditoria de transações financeiras, a Tabela Fato (fato_transacao) registra o grão atômico (uma linha por liquidação) contendo chaves substitutas (surrogate keys) e métricas aditivas (valor_transacao, tarifa). As dimensões desnormalizadas conectam-se diretamente em estrela: dim_tempo, dim_instituicao, dim_cliente (origem/destino) e dim_canal, minimizando JOINs e otimizando consultas OLAP (slice, dice, roll-up e drill-down).

(b) Para lidar com mudanças cadastrais (ex.: alteração de faixa de renda ou segmento do cliente), empregam-se Slowly Changing Dimensions (SCD): Tipo 1 sobrescreve o valor sem preservar histórico (útil para correção de erro); Tipo 2 insere novo registro com nova surrogate key, dt_inicio, dt_fim e flag_ativo, preservando integralmente o histórico temporal exigido em auditoria; Tipo 3 mantém apenas o valor anterior em coluna adicional.

(c) Para detectar picos anômalos por conta em janela móvel sem perder linhas de detalhe, usa-se CTE (WITH) aliada a Window Functions:
WITH base AS (SELECT id_conta, dt_tx, valor, AVG(valor) OVER (PARTITION BY id_conta ORDER BY dt_tx ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) AS media_7tx, LAG(dt_tx) OVER (PARTITION BY id_conta ORDER BY dt_tx) AS tx_anterior FROM fato_transacao)
SELECT * FROM base WHERE valor > 3 * media_7tx;

(d) Para escalabilidade, recomenda-se particionamento da Tabela Fato por dt_tx (partition pruning), armazenamento colunar/clusterizado por id_conta, índices B-tree ou cobridores em colunas de filtro seletivas e atualização periódica das estatísticas do otimizador de consultas.`,
    structure_breakdown: [
      { paragraph: 1, type: 'Introdução / Tese', text: '(a) No Star Schema para auditoria de transações financeiras...', explanation: 'Define grão atômico, chaves substitutas, fatos aditivos e dimensões em estrela.' },
      { paragraph: 2, type: 'Desenvolvimento 1', text: '(b) Para lidar com mudanças cadastrais...', explanation: 'Contrasta SCD Tipos 1, 2 e 3, destacando Tipo 2 para trilhas de auditoria.' },
      { paragraph: 3, type: 'Desenvolvimento 2', text: '(c) Para detectar picos anômalos por conta em janela móvel...', explanation: 'Escreve query SQL real com CTE + AVG/LAG OVER (PARTITION BY ... ORDER BY ...).' },
      { paragraph: 4, type: 'Conclusão / Remédio', text: '(d) Para escalabilidade, recomenda-se particionamento...', explanation: 'Conclui com partition pruning, índices, armazenamento colunar e estatísticas do otimizador.' }
    ],
    legal_citations: ['Star Schema (grão atômico / surrogate keys)', 'SCD Tipos 1, 2 e 3', 'SQL CTE + Window Functions (OVER PARTITION BY / LAG)', 'Partition Pruning & Índices Colunares'],
    gold_tips: [
      'Sempre explicite o grão da Tabela Fato — é o primeiro critério corrigido pela FGV.',
      'Escreva o SQL com sintaxe válida e sem confundir GROUP BY com Window Function.',
      'Justifique SCD Tipo 2 pela necessidade de rastreabilidade histórica em fiscalizações.'
    ]
  }
];

export const DEFAULT_BACEN_PLAN = {
  routine_mode: 'modo_janeiro',
  score_blueprint: {
    total_max: 140,
    target_rj_discursivas: 75,
    vacancies_rj: '5 vagas (3 AC, 1 PcD, 1 PPP) + CR',
    exam_date: BACEN_EXAM_DATE,
    stages: [
      { label: 'Objetiva · Módulo I (Gerais)', format: '30 questões (A–E)', points: 30, pct: '21,4%', cutoff: 'Mín. 15 acertos (50%)' },
      { label: 'Objetiva · Módulo II (Específicos)', format: '60 questões (A–E)', points: 60, pct: '42,9%', cutoff: 'Mín. 30 acertos (50%)' },
      { label: 'Discursiva (Só Específicos)', format: '2 questões × 30 linhas', points: 40, pct: '28,6%', cutoff: 'Mín. 10 pts em CADA' },
      { label: 'Avaliação de Títulos', format: 'Pós (5) + Exp. (5)', points: 10, pct: '7,1%', cutoff: 'Classificatório' }
    ]
  },
  routines: {
    modo_janeiro: {
      id: 'modo_janeiro',
      name: 'Modo 1 — Janeiro (Sem Jiu-Jitsu)',
      period: '06/01 a 31/01/2027',
      dailyHours: 4.5,
      summary: '4h30 líquidas seg–sex (05:00–06:30 + 18:00–20:00 + 21:30–22:30). Pausa fixa às 20:50 (esposa + jantar) e descanso mínimo de 6h.',
      weekly_grid: [
        { day: 'Segunda', morning: 'B4 — Estatística (do zero)', night1: 'B6 — ML (conceitos, treino/teste, pré-proc.)', night2: 'Português FGV (teoria curta + questões)' },
        { day: 'Terça', morning: 'B1 — SQL & Modelagem (ER/Dim + JOINs)', night1: 'B3 — Eng. de Dados (ETL/ELT, arquiteturas)', night2: 'Legislação & Ética (Lei 8.112 + Ética)' },
        { day: 'Quarta', morning: 'B4 — Estatística (do zero)', night1: 'B6 — ML (métricas, overfitting, validação)', night2: 'Português FGV (questões comentadas)' },
        { day: 'Quinta', morning: 'B1 — SQL & Arquitetura (Subqueries, DW, Lake)', night1: 'B2 — Python/Pandas (questões FGV + lacunas)', night2: 'Inglês FGV (1 texto + 4–5 questões)' },
        { day: 'Sexta', morning: 'B4 — Estatística (revisão + bateria FGV)', night1: 'B7 — Governança / LGPD (ou reforço B1/B6)', night2: 'RLM FGV (questões)' },
        { day: 'Sábado', morning: '08:00–12:00: Núcleo Duro (2h B4 + 2h B1/B6)', night1: '14:00–17:30: Específicos Apoio + Português', night2: 'Livre / Descanso' },
        { day: 'Domingo', morning: '08:00–12:00: Diagnóstico / Bateria FGV', night1: '14:00–17:30: Correção + Caderno de Erros', night2: 'Organizar semana' }
      ]
    },
    modo_fev_abr: {
      id: 'modo_fev_abr',
      name: 'Modo 2 — Fev a Abr (Com Jiu-Jitsu Ter/Qui)',
      period: '01/02 a 10/04/2027',
      dailyHours: 4,
      summary: 'Bloco 05:00–06:30 sagrado todo dia útil. Seg/Qua/Sex rotina noturna cheia; Ter/Qui Jiu-Jitsu 20:00–21:30 preservando sono. Deslocamento metrô = Anki + Inglês + LGPD.',
      weekly_grid: [
        { day: 'Segunda', morning: 'B4 — Econometria / Causal / EVT', night1: 'B6 — LLMs, RAG, Agentes & MLOps', night2: 'Português FGV (questões)' },
        { day: 'Terça', morning: 'B1 — Lakehouse, Data Mesh, SQL Window', night1: 'Metrô: Anki + Inglês / LGPD', night2: '🥋 Jiu-Jitsu 20:00–21:30 (sem sacrificar sono)' },
        { day: 'Quarta', morning: 'B4 — Séries Temporais / Sobrevivência', night1: 'B3 — Spark, Kafka, Airflow, Cloud', night2: 'Português FGV / Discursiva' },
        { day: 'Quinta', morning: 'B1 / B5 — DAX, KPIs & Auditoria SQL', night1: 'Metrô: Anki + Caderno de Erros', night2: '🥋 Jiu-Jitsu 20:00–21:30 (sem sacrificar sono)' },
        { day: 'Sexta', morning: 'B6 — Revisão Erros ML / SHAP / Drift', night1: 'B7 / B8 — DAMA, LGPD & Decisão Pública', night2: 'Legislação / RLM FGV' },
        { day: 'Sábado', morning: '08:00–12:00: Compensação Núcleo Duro + Provas FGV', night1: '14:00–17:30: 1 Discursiva manuscrita (30 linhas, 1h30)', night2: 'Livre / Família' },
        { day: 'Domingo', morning: '08:00–13:00: Simulado Completo FGV (90q)', night1: '14:00–17:30: Caderno de Erros + Flashcards', night2: 'Ajuste de rota' }
      ]
    }
  },
  sprints: [
    {
      id: 'sprint_1',
      number: 1,
      title: 'Base Cirúrgica I',
      period: '06/01 – 19/01 (2 sem.)',
      phase: 'Fase 1: Base Cirúrgica 80/20',
      rhythm: 'Modo Janeiro (4h30/dia)',
      focus: 'B1: Modelagem ER/Dimensional, SQL até JOIN/Subquery. B4: Descritiva, Probabilidade, Bayes, Distribuições. B6: Supervisionado/Não-superv., pré-proc., métricas. Gerais: Português FGV + Lei 8.112 e Ética.',
      deliverable: 'Resolver cvm2024_p7_tarde.pdf como diagnóstico inicial + abrir Caderno de Erros FGV.',
      targetPdfs: ['cvm2024_p7_tarde.pdf'],
      status: 'em_andamento'
    },
    {
      id: 'sprint_2',
      number: 2,
      title: 'Base Cirúrgica II',
      period: '20/01 – 02/02 (2 sem.)',
      phase: 'Fase 1: Base Cirúrgica 80/20',
      rhythm: 'Modo Janeiro (4h30/dia)',
      focus: 'B1: DW, Data Lake, Lakehouse, Data Mesh, NoSQL, ACID, CTE e Window Functions. B3: ETL/ELT, Airflow, Kafka, Spark, Parquet. B4: Testes de hipóteses, p-valor, IC, Regressão Linear/Logística. B6: Ensembles, clustering, PCA, Data Leakage. Gerais: Leis 8.429 e 12.846.',
      deliverable: 'Fechar 100% da Legislação/Ética + pagar GRU da inscrição (prazo 05/02).',
      targetPdfs: ['cvm2024_p7_manha.pdf'],
      status: 'planejada'
    },
    {
      id: 'sprint_3',
      number: 3,
      title: 'Diferenciais do Bacen + Discursivas',
      period: '03/02 – 16/02 (2 sem.)',
      phase: 'Fase 2: Aprofundamento + Discursiva',
      rhythm: 'Modo Fev–Abr (Volta Jiu-Jitsu)',
      focus: 'B4: Séries Temporais (ARIMA), Painel, Sobrevivência (Kaplan-Meier/Cox), Inferência Causal (DiD/PSM/RDD), Valores Extremos (GEV/Pareto). B6: Deep Learning, LLMs, RAG, Agentes, MLOps/Drift/SHAP. B5: Power BI/DAX. B7: DAMA-DMBOK, LGPD, ISO 27001, IA Resp.',
      deliverable: '2 Discursivas manuscritas (30 linhas, caneta, 1h30) nos moldes TJ-RJ 2026 CD e IA.',
      targetPdfs: ['tjrj2026_cd.pdf', 'tjrj2026_ia.pdf'],
      status: 'planejada'
    },
    {
      id: 'sprint_4',
      number: 4,
      title: 'Fechamento do Edital',
      period: '17/02 – 02/03 (2 sem.)',
      phase: 'Fase 2: Aprofundamento + Discursiva',
      rhythm: 'Modo Fev–Abr (c/ Jiu-Jitsu)',
      focus: 'B2: Python/Pandas/Sklearn, Git/Docker/K8s + poda cirúrgica em R (pipes/dplyr). B3: Observabilidade, DataOps, Cloud/Serverless. B8: Pesquisa Operacional, Multicritério, Políticas Públicas, Projetos. Gerais: RLM + Inglês técnico.',
      deliverable: 'Resolver tjrj2026_cd.pdf e tjrj2026_ia.pdf na íntegra + 2 Discursivas (Lakehouse/Mesh e Inferência Causal).',
      targetPdfs: ['tjrj2026_cd.pdf', 'tjrj2026_ia.pdf'],
      status: 'planejada'
    },
    {
      id: 'sprint_5',
      number: 5,
      title: 'Bateria FGV + Discursiva',
      period: '03/03 – 16/03 (2 sem.)',
      phase: 'Fase 2: Aprofundamento + Discursiva',
      rhythm: 'Modo Fev–Abr (c/ Jiu-Jitsu)',
      focus: '70% prática FGV + 30% revisão cirúrgica dos tópicos < 70% de acerto no Caderno de Erros. Reforço pesado em Português FGV (20 q/sem).',
      deliverable: 'Resolver mpees2026_cd.pdf e algo2026_cd.pdf na íntegra + 2 Discursivas (Modelagem/SQL e caso SFN/Pix).',
      targetPdfs: ['mpees2026_cd.pdf', 'algo2026_cd.pdf'],
      status: 'planejada'
    },
    {
      id: 'sprint_6',
      number: 6,
      title: 'Simulação Real de Guerra',
      period: '17/03 – 30/03 (2 sem.)',
      phase: 'Fase 3: Reta Final & Simulados',
      rhythm: 'Modo Fev–Abr (c/ Jiu-Jitsu)',
      focus: 'Ataque exclusivo aos gargalos do Caderno de Erros + revisão de Inglês/RLM + epe2024_cd.pdf.',
      deliverable: '2 Simulados Completos (9h no domingo): 5h manhã (90q) + 4h tarde (2 discursivas de 30 linhas).',
      targetPdfs: ['epe2024_cd.pdf'],
      status: 'planejada'
    },
    {
      id: 'sprint_7',
      number: 7,
      title: 'Reta Final & Polimento',
      period: '31/03 – 10/04 (10 dias)',
      phase: 'Fase 3: Reta Final & Simulados',
      rhythm: 'Zero matéria nova · Descanso 09–10/04',
      focus: 'Revisão de alta precisão: fórmulas estatísticas/métricas, SQL/DAX, artigos-chave (8.112/8.429/12.846/LGPD), dimensões DAMA, parâmetros RAG/ML.',
      deliverable: '1 Simulado Final (técnica de 2 passagens na objetiva) → 11/04: Dia D!',
      targetPdfs: [],
      status: 'planejada'
    }
  ],
  stats_ladder: [
    {
      id: 'step_1',
      title: 'Degrau 1 · Sprint 1 (06/01 – 19/01)',
      subtitle: 'Fundamentos do Zero: Descritiva, Probabilidade & Distribuições',
      items: [
        { id: 's1_1', label: 'Estatística descritiva (média, mediana, variância, desvio-padrão, quartis, boxplot, correlação)', done: false },
        { id: 's1_2', label: 'Probabilidade básica, condicional e Teorema de Bayes (cenários de fraude/risco)', done: false },
        { id: 's1_3', label: 'Variáveis aleatórias e distribuições (Binomial, Poisson e Normal)', done: false }
      ]
    },
    {
      id: 'step_2',
      title: 'Degrau 2 · Sprint 2 (20/01 – 02/02)',
      subtitle: 'Inferência & Regressão Linear',
      items: [
        { id: 's2_1', label: 'Amostragem, Teorema Central do Limite (TCL) e Intervalo de Confiança', done: false },
        { id: 's2_2', label: 'Testes de hipóteses (p-valor, Erro Tipo I/II, poder, t, z, qui-quadrado, ANOVA)', done: false },
        { id: 's2_3', label: 'Regressão linear simples/múltipla (MQO, R², VIF/multicolinearidade, heterocedasticidade)', done: false }
      ]
    },
    {
      id: 'step_3',
      title: 'Degrau 3 · Sprint 3 (03/02 – 16/02)',
      subtitle: 'Econometria, Causalidade & Diferenciais BACEN',
      items: [
        { id: 's3_1', label: 'Regressão logística e interpretação de odds ratio / saída estatística', done: false },
        { id: 's3_2', label: 'Séries temporais (estacionariedade, ACF/PACF, ARIMA) e Dados em Painel', done: false },
        { id: 's3_3', label: 'Inferência causal (DiD, PSM, RDD), Sobrevivência (Kaplan-Meier/Cox) e Valores Extremos (GEV/Pareto)', done: false }
      ]
    }
  ],
  admin_checklist: [
    { id: 'adm_1', date: '04/01/2027', label: 'Abrir inscrição no site da FGV (verificar isenção entre 04 e 06/01)', done: false },
    { id: 'adm_2', date: '06/01/2027', label: 'Adquirir curso pós-edital do Gran (Inteligência de Dados) e iniciar Sprint 1', done: false },
    { id: 'adm_3', date: 'Até 04/02/2027', label: 'Conferir homologação da inscrição + separar diplomas/declarações de Títulos (até 10 pts)', done: false },
    { id: 'adm_4', date: 'Até 05/02/2027', label: 'Efetuar pagamento da GRU da taxa de inscrição (R$ 100,00)', done: false }
  ]
};

const BACEN_PDF_METADATA = {
  'edital_auditor_bacen_2026.pdf': {
    title: 'Edital Oficial nº 01/2026 — Auditor BACEN (Perfil 3)',
    subject: 'Edital & Estratégia',
    totalPages: 58
  },
  'cvm2024_p7_tarde.pdf': {
    title: 'CVM 2024 — Ciência de Dados (Tarde · Diagnóstico Sprint 1)',
    subject: 'Simulados FGV · Dados',
    totalPages: 24
  },
  'cvm2024_p7_manha.pdf': {
    title: 'CVM 2024 — Ciência de Dados (Manhã + Discursiva)',
    subject: 'Simulados FGV · Dados',
    totalPages: 22
  },
  'tjrj2026_cd.pdf': {
    title: 'TJ-RJ 2026 — Cientista de Dados (Obj + Discursiva)',
    subject: 'Simulados FGV · Dados',
    totalPages: 20
  },
  'tjrj2026_ia.pdf': {
    title: 'TJ-RJ 2026 — Analista de IA (Obj + Discursiva)',
    subject: 'Simulados FGV · Dados',
    totalPages: 20
  },
  'mpees2026_cd.pdf': {
    title: 'MPE-ES 2026 — Cientista de Dados e BI (Obj + Disc.)',
    subject: 'Simulados FGV · Dados',
    totalPages: 28
  },
  'algo2026_cd.pdf': {
    title: 'AL-GO 2026 — Analista de Ciência de Dados (Obj + Disc.)',
    subject: 'Simulados FGV · Dados',
    totalPages: 22
  },
  'epe2024_cd.pdf': {
    title: 'EPE 2024 — Ciência de Dados (Objetiva FGV)',
    subject: 'Simulados FGV · Dados',
    totalPages: 18
  }
};

export const SEED_QUESTIONS = [
  // B4 — Probabilidade, Estatística & Econometria (4 questões)
  {
    id: 1,
    subject: 'B4 · Probabilidade, Estatística & Econometria',
    topic: 'Teorema de Bayes (Fraude/Risco)',
    banca: 'FGV',
    year: 2026,
    statement: 'Em um sistema de monitoramento Pix, 1% das transações são fraudulentas. Um detector acerta 90% das fraudes reais (sensibilidade) e gera falso alarme em 5% das transações legítimas. Se uma transação gerou alerta, a probabilidade aproximada de ela ser realmente fraude é:',
    options: [
      '15,4%',
      '50,0%',
      '90,0%',
      '95,0%',
      '8,6%'
    ],
    correct_answer: 'A',
    explanation: 'P(F|+) = (0,01 × 0,90) / (0,01 × 0,90 + 0,99 × 0,05) = 0,009 / (0,009 + 0,0495) = 0,009 / 0,0585 ≈ 15,38%. Clássica pegadinha da FGV (confundir sensibilidade 90% com precisão).'
  },
  {
    id: 2,
    subject: 'B4 · Probabilidade, Estatística & Econometria',
    topic: 'Testes de Hipóteses & p-valor',
    banca: 'FGV',
    year: 2026,
    statement: 'Ao testar se uma nova regra de crédito reduziu a inadimplência (H0: diferença = 0), o analista obteve p-valor = 0,03 ao nível de significância α = 5%. A interpretação tecnicamente correta é:',
    options: [
      'Há 3% de probabilidade de que a hipótese nula H0 seja verdadeira.',
      'Há 97% de probabilidade de que a nova regra tenha causado a redução.',
      'Se H0 fosse verdadeira, a probabilidade de observar uma estatística tão ou mais extrema que a amostral seria de 3%, levando à rejeição de H0.',
      'O erro Tipo II ocorreu com probabilidade exata de 3%.',
      'Deve-se aceitar H0 porque p-valor é menor que 0,05.'
    ],
    correct_answer: 'C',
    explanation: 'O p-valor NÃO é P(H0 verdadeira). Ele mede a probabilidade de observar os dados obtidos (ou mais extremos) supondo H0 verdadeira. Como 0,03 < 0,05, rejeita-se H0.'
  },
  {
    id: 3,
    subject: 'B4 · Probabilidade, Estatística & Econometria',
    topic: 'Regressão Linear & Pressupostos',
    banca: 'FGV',
    year: 2025,
    statement: 'Um modelo MQO apresenta R² = 0,94, estatística F altamente significativa, porém coeficientes individuais com erros-padrão elevados e VIF = 18 para duas variáveis explicativas. Esse diagnóstico evidencia:',
    options: [
      'Heterocedasticidade severa que enviesa diretamente os estimadores MQO.',
      'Multicolinearidade forte, inflando a variância dos estimadores individuais sem enviesar as previsões.',
      'Autocorrelação de primeira ordem nos resíduos (Durbin-Watson = 2).',
      'Erro de especificação por omissão de termo quadrático.',
      'Que o modelo deve ter o intercepto removido imediatamente.'
    ],
    correct_answer: 'B',
    explanation: 'VIF > 10 aliado a R² alto e testes t individuais fracos é assinatura clássica de multicolinearidade. Os estimadores continuam não enviesados, mas com variância inflada.'
  },
  {
    id: 4,
    subject: 'B4 · Probabilidade, Estatística & Econometria',
    topic: 'Inferência Causal (DiD / EVT / Sobrevivência)',
    banca: 'FGV',
    year: 2026,
    statement: 'Para estimar o impacto causal de uma resolução do Banco Central comparando bancos afetados (tratamento) e não afetados (controle) antes e depois da norma via Diferenças-em-Diferenças (DiD), a premissa identificadora fundamental é:',
    options: [
      'Que ambos os grupos tenham exatamente a mesma média de inadimplência antes da intervenção.',
      'Tendências paralelas: na ausência da intervenção, os dois grupos seguiriam trajetórias médias paralelas.',
      'A alocação aleatória obrigatória dos bancos entre os grupos.',
      'Que a série temporal de controle seja obrigatoriamente estacionária em variância.',
      'Utilização exclusiva de distribuição de Pareto Generalizada (EVT).'
    ],
    correct_answer: 'B',
    explanation: 'O DiD permite níveis iniciais diferentes (eliminados pelo efeito fixo de grupo), mas exige que, sem o choque regulatório, tratados e controles evoluiriam de forma paralela.'
  },
  // B1 — Arquitetura, Modelagem & Bancos de Dados (SQL) (3 questões)
  {
    id: 5,
    subject: 'B1 · Arquitetura, Modelagem & Bancos de Dados (SQL)',
    topic: 'SQL Window Functions',
    banca: 'FGV',
    year: 2026,
    statement: 'Em um banco PostgreSQL, qual função de janela atribui a mesma posição a valores empatados e NÃO deixa lacunas (pulos) na numeração subsequente (ex.: 1, 1, 2, 3)?',
    options: [
      'ROW_NUMBER()',
      'RANK()',
      'DENSE_RANK()',
      'NTILE(4)',
      'PERCENT_RANK()'
    ],
    correct_answer: 'C',
    explanation: 'DENSE_RANK() mantém empates com o mesmo número sem pular (1, 1, 2). RANK() pula (1, 1, 3). ROW_NUMBER() numera sequencialmente sem empates (1, 2, 3).'
  },
  {
    id: 6,
    subject: 'B1 · Arquitetura, Modelagem & Bancos de Dados (SQL)',
    topic: 'Modelagem Dimensional & SCD',
    banca: 'FGV',
    year: 2025,
    statement: 'No desenho de um Data Warehouse de supervisão bancária, é necessário preservar todo o histórico de mudanças de classificação de risco de uma instituição financeira ao longo dos anos. Deve-se aplicar:',
    options: [
      'SCD Tipo 0 (atributo fixo sem atualização).',
      'SCD Tipo 1 (sobrescrita direta do atributo antigo).',
      'SCD Tipo 2 (criação de novo registro com chave substituta e datas de vigência).',
      'SCD Tipo 3 (manutenção apenas de uma coluna com o valor imediatamente anterior).',
      'Snowflake exclusivamente sem tabela fato.'
    ],
    correct_answer: 'C',
    explanation: 'SCD Tipo 2 preserva histórico completo inserindo nova linha com surrogate key, data_inicio, data_fim e flag_ativo — essencial em trilhas de auditoria.'
  },
  {
    id: 7,
    subject: 'B1 · Arquitetura, Modelagem & Bancos de Dados (SQL)',
    topic: 'DW vs Data Lake vs Lakehouse vs Data Mesh',
    banca: 'FGV',
    year: 2026,
    statement: 'Sobre arquiteturas modernas de dados, assinale a afirmação correta:',
    options: [
      'O Data Lakehouse combina armazenamento de objetos de baixo custo com camada de metadados aberta (Delta/Iceberg) que oferece transações ACID e governança sobre dados estruturados e não estruturados.',
      'O Data Warehouse tradicional utiliza schema-on-read para armazenar vídeos e áudios brutos com baixo custo.',
      'O Data Mesh exige centralização total de todos os pipelines em uma única equipe monolítica de TI.',
      'O teorema CAP afirma que um sistema distribuído sempre garante Consistência, Disponibilidade e Tolerância a Partição simultaneamente.',
      'Bancos NoSQL orientados a grafos são sempre mais eficientes que colunares para agregações analíticas OLAP em bilhões de linhas.'
    ],
    correct_answer: 'A',
    explanation: 'O Lakehouse une o baixo custo/flexibilidade do Data Lake à confiabilidade ACID e desempenho SQL do DW. Data Mesh é descentralizado por domínios.'
  },
  // B6 — Machine Learning, Ciência de Dados & IA (LLMs/RAG) (3 questões)
  {
    id: 8,
    subject: 'B6 · Machine Learning, Ciência de Dados & IA (LLMs/RAG)',
    topic: 'Data Leakage & Pré-processamento',
    banca: 'FGV',
    year: 2026,
    statement: 'Um cientista de dados aplicou StandardScaler e SMOTE no dataset inteiro ANTES de chamar train_test_split() e obteve AUC = 0,98 na validação. Em produção, o modelo degradou severamente. A causa provável é:',
    options: [
      'Underfitting causado por excesso de regularização L1 (Lasso).',
      'Data leakage (vazamento de dados) porque estatísticas e amostras sintéticas do conjunto de teste contaminaram o treino.',
      'Uso incorreto de regressão logística para problema de regressão contínua.',
      'Eliminação do termo de viés (bias) em redes neurais profundas.',
      'Conceito de drift sem nenhuma relação com pré-processamento.'
    ],
    correct_answer: 'B',
    explanation: 'Ajustar scalers, imputadores ou oversampling (SMOTE) antes da divisão treino/teste vaza informações do teste para o treino, inflando artificialmente a métrica.'
  },
  {
    id: 9,
    subject: 'B6 · Machine Learning, Ciência de Dados & IA (LLMs/RAG)',
    topic: 'RAG (Chunking, Reranking & Grounding)',
    banca: 'FGV',
    year: 2026,
    statement: 'Em uma aplicação RAG para consulta de resoluções do CMN, o sistema frequentemente perde contexto na fronteira dos parágrafos e traz trechos irrelevantes na posição intermediária do prompt. A dupla de ajustes mais indicada é:',
    options: [
      'Aumentar chunk_size para 20.000 tokens com overlap zero e aumentar top-k para 30.',
      'Aplicar chunking semântico com overlap adequado (10–20%), busca híbrida e reranking antes de reduzir top-k.',
      'Remover todos os embeddings vetoriais e treinar o LLM do zero toda semana.',
      'Desativar o system prompt para reduzir o consumo de memória GPU.',
      'Aumentar a temperatura (temperature = 1.8) para melhorar a fidelidade factual.'
    ],
    correct_answer: 'B',
    explanation: 'Overlap evita corte abrupto de artigos; busca híbrida + reranking melhora a precisão dos trechos recuperados, reduzindo top-k e mitigando "lost in the middle".'
  },
  {
    id: 10,
    subject: 'B6 · Machine Learning, Ciência de Dados & IA (LLMs/RAG)',
    topic: 'MLOps, Drift & Explicabilidade',
    banca: 'FGV',
    year: 2026,
    statement: 'Um modelo de risco de crédito em produção manteve a distribuição das variáveis de entrada X inalterada, mas a relação P(Y|X) mudou após um choque macroeconômico súbito. Esse fenômeno é classificado como:',
    options: [
      'Data Drift (covariate shift).',
      'Concept Drift.',
      'Data Leakage.',
      'Multicolinearidade perfeita.',
      'Overfitting de hiperparâmetro k no k-means.'
    ],
    correct_answer: 'B',
    explanation: 'Data Drift muda P(X) (distribuição das features). Concept Drift muda P(Y|X) (o próprio significado/relação entre entrada e alvo).'
  },
  // B3 — Engenharia, Integração & Processamento de Dados (2 questões)
  {
    id: 11,
    subject: 'B3 · Engenharia, Integração & Processamento de Dados',
    topic: 'Apache Spark & Parquet',
    banca: 'FGV',
    year: 2026,
    statement: 'No Apache Spark, qual característica permite que o otimizador Catalyst reorganize e combine transformações (como filter e select) antes de disparar o processamento distribuído?',
    options: [
      'Eager evaluation com escrita síncrona em disco a cada passo.',
      'Lazy evaluation (avaliação preguiçosa) sobre DAGs, disparada apenas por actions como count() ou write().',
      'Shuffle obrigatório em todas as operações de map().',
      'Uso exclusivo do formato JSON não compactado.',
      'Armazenamento orientado a linhas no HDFS sem cache.'
    ],
    correct_answer: 'B',
    explanation: 'No Spark, transformations são lazy (apenas montam o plano lógico/DAG). Só uma action dispara a execução, permitindo predicate pushdown e menos shuffle.'
  },
  {
    id: 12,
    subject: 'B3 · Engenharia, Integração & Processamento de Dados',
    topic: 'Apache Airflow & Kafka',
    banca: 'FGV',
    year: 2025,
    statement: 'Uma DAG do Apache Airflow reprocessou o dia 10/01 após uma falha de rede e duplicou linhas no Data Lakehouse. A propriedade de engenharia de dados que evita esse problema em reexecuções é:',
    options: [
      'Acoplamento forte entre produtores e consumidores.',
      'Idempotência das tarefas (reexecutar a mesma janela produz exatamente o mesmo estado final).',
      'Aumento do número de consumer groups no Kafka acima do número de partições.',
      'Desativação de logs e retries.',
      'Conversão obrigatória de ELT para processamento manual.'
    ],
    correct_answer: 'B',
    explanation: 'Tarefas idempotentes (ex.: overwrite de partição diária ou MERGE por chave primária) garantem segurança em backfills e retries no Airflow.'
  },
  // B7 — Governança, Qualidade, LGPD & IA Responsável (2 questões)
  {
    id: 13,
    subject: 'B7 · Governança (DAMA), Qualidade, LGPD & IA Responsável',
    topic: 'LGPD no Setor Público',
    banca: 'FGV',
    year: 2026,
    statement: 'À luz da LGPD (Lei nº 13.709/2018), no tratamento de dados pessoais por órgãos públicos (como o Banco Central) para execução de políticas públicas e competências legais:',
    options: [
      'O consentimento expresso e assinado do titular é indispensável em 100% dos casos.',
      'Dispensa-se o consentimento quando o tratamento for necessário para execução de políticas públicas ou obrigação legal, mantendo-se transparência e finalidade.',
      'Dados anonimizados continuam integralmente submetidos à LGPD em qualquer situação.',
      'Dados pseudonimizados perdem a proteção da lei mesmo que o controlador detenha a chave de reidentificação.',
      'Não existe direito à revisão de decisões automatizadas no texto legal.'
    ],
    correct_answer: 'B',
    explanation: 'Arts. 7º, III e 23 da LGPD dispensam consentimento para execução de políticas públicas e obrigação legal. Atenção: anonimizado sai da lei; pseudonimizado CONTINUA dado pessoal.'
  },
  {
    id: 14,
    subject: 'B7 · Governança (DAMA), Qualidade, LGPD & IA Responsável',
    topic: 'DAMA-DMBOK Papéis de Governança',
    banca: 'FGV',
    year: 2025,
    statement: 'No framework DAMA-DMBOK, o papel responsável pela execução operacional da qualidade, curadoria do dicionário de dados e resolução diária de inconsistências nos metadados é o:',
    options: [
      'Data Owner (Proprietário dos Dados).',
      'Data Steward (Curador de Dados).',
      'Product Owner de Infraestrutura.',
      'Scrum Master.',
      'Encarregado de Manutenção de Hardware.'
    ],
    correct_answer: 'B',
    explanation: 'Data Owner tem responsabilidade executiva e decisão de acesso/negócio. Data Steward atua na curadoria operacional diária da qualidade e dos metadados.'
  },
  // G1 — Língua Portuguesa FGV (2 questões)
  {
    id: 15,
    subject: 'Língua Portuguesa (FGV)',
    topic: 'Reescrita & Semântica FGV',
    banca: 'FGV',
    year: 2026,
    statement: 'Em "Ainda que os modelos sejam precisos, a governança é indispensável", a substituição do conectivo sublinhado que PRESERVA o sentido concessivo e a correção gramatical é:',
    options: [
      'Porquanto os modelos sejam precisos...',
      'Conquanto os modelos sejam precisos...',
      'Desde que os modelos são precisos...',
      'Posto que os modelos sejam imprecisos...',
      'Por conseguinte os modelos sejam precisos...'
    ],
    correct_answer: 'B',
    explanation: '"Conquanto" é conjunção subordinativa concessiva (equivalente a "ainda que", "embora"), regendo o verbo no subjuntivo. "Porquanto" tem valor causal/explicativo.'
  },
  {
    id: 16,
    subject: 'Língua Portuguesa (FGV)',
    topic: 'Morfologia Aplicada (Valor do SE / QUE)',
    banca: 'FGV',
    year: 2026,
    statement: 'Assinale a alternativa em que a palavra "como" expressa valor semântico de CONFORMIDADE (e não de causa ou comparação):',
    options: [
      'Como choveu muito, a auditoria presencial foi adiada.',
      'O algoritmo respondeu tão rápido como o servidor antigo.',
      'Conforme os registros foram auditados, como determina a resolução vigente.',
      'Ela atua como especialista em séries temporais.',
      'Como não havia dados rotulados, usou-se clustering.'
    ],
    correct_answer: 'C',
    explanation: 'Em "como determina a resolução vigente", "como" equivale a "conforme" / "segundo" (conformativa). Nas opções A e E tem valor causal; em B, comparativo.'
  },
  // G4 — Legislação & Ética (2 questões)
  {
    id: 17,
    subject: 'Legislação & Ética (Leis 8.112, 8.429, 12.846)',
    topic: 'Improbidade Administrativa (Lei 8.429/92 atualizada)',
    banca: 'FGV',
    year: 2026,
    statement: 'Após as alterações promovidas pela Lei nº 14.230/2021 na Lei de Improbidade Administrativa (Lei nº 8.429/1992), a configuração de ato de improbidade administrativa exige:',
    options: [
      'Culpa grave ou dolo eventual em qualquer modalidade.',
      'Apenas culpa simples nos atos que causam prejuízo ao erário.',
      'Exclusivamente dolo (vontade livre e consciente de alcançar o resultado ilícito), extinguindo a modalidade culposa.',
      'Mera ilegalidade formal sem comprovação de intenção.',
      'Autorização prévia do Conselho Monetário Nacional.'
    ],
    correct_answer: 'C',
    explanation: 'A Lei 14.230/2021 extinguiu a improbidade culposa: todas as modalidades (arts. 9º, 10 e 11) exigem dolo específico.'
  },
  {
    id: 18,
    subject: 'Legislação & Ética (Leis 8.112, 8.429, 12.846)',
    topic: 'Lei Anticorrupção (Lei 12.846/13)',
    banca: 'FGV',
    year: 2025,
    statement: 'Sobre a responsabilização de pessoas jurídicas prevista na Lei Anticorrupção (Lei nº 12.846/2013), assinale a afirmativa correta:',
    options: [
      'É subjetiva, dependendo da comprovação de dolo dos sócios majoritários.',
      'É objetiva nos âmbitos administrativo e civil, independentemente de culpa ou dolo da pessoa jurídica.',
      'A celebração de acordo de leniência extingue integralmente a obrigação de reparar o dano.',
      'Aplica-se apenas a sociedades de economia mista federais.',
      'Isenta a pessoa jurídica da multa caso os dirigentes sejam demitidos.'
    ],
    correct_answer: 'B',
    explanation: 'A Lei 12.846/2013 estabelece responsabilidade OBJETIVA administrativa e civil das pessoas jurídicas. O acordo de leniência NÃO exime da reparação integral do dano.'
  },
  // B2 — Programação & Eng. de Software (Python, Git, Docker) (2 questões)
  {
    id: 19,
    subject: 'B2 · Programação & Eng. de Software (Python, Git, Docker)',
    topic: 'Python / Pandas',
    banca: 'FGV',
    year: 2026,
    statement: 'Em um DataFrame Pandas chamado df com colunas ["banco", "valor"], qual comando retorna a soma de "valor" por "banco" ordenando do maior para o menor?',
    options: [
      'df.groupby("banco")["valor"].sum().sort_values(ascending=False)',
      'df.sort("banco").groupby("valor").count()',
      'df.loc["banco", "valor"].mean()',
      'df.merge("banco", how="sum")',
      'df.fillna("banco").sum()'
    ],
    correct_answer: 'A',
    explanation: 'groupby("banco")["valor"].sum() agrega por banco e .sort_values(ascending=False) ordena decrescente.'
  },
  {
    id: 20,
    subject: 'B2 · Programação & Eng. de Software (Python, Git, Docker)',
    topic: 'Docker vs Máquina Virtual & Git',
    banca: 'FGV',
    year: 2025,
    statement: 'Em relação à conteinerização com Docker comparada a máquinas virtuais tradicionais (VMs), é correto afirmar que:',
    options: [
      'Cada contêiner executa seu próprio kernel de sistema operacional completo via hipervisor.',
      'Contêineres compartilham o kernel do sistema operacional hospedeiro, sendo mais leves e de inicialização mais rápida que VMs.',
      'Não é possível versionar a definição de uma imagem Docker em repositórios Git.',
      'O comando git merge apaga permanentemente o histórico de todos os commits anteriores.',
      'Kubernetes não oferece suporte a escalonamento automático de contêineres.'
    ],
    correct_answer: 'B',
    explanation: 'Contêineres isolam processos em user-space compartilhando o kernel do host, o que os torna muito mais leves e rápidos que VMs.'
  },
  // B5 — Análise, BI & Visualização (1 questão)
  {
    id: 21,
    subject: 'B5 · Análise, BI & Visualização (Power BI, DAX, KPIs)',
    topic: 'Power BI & DAX (Medidas vs Colunas Calculadas)',
    banca: 'FGV',
    year: 2026,
    statement: 'No Power BI com linguagem DAX, qual é a principal diferença entre uma Medida e uma Coluna Calculada?',
    options: [
      'A Medida é materializada em memória linha a linha durante o carregamento e consome RAM fixa.',
      'A Coluna Calculada responde dinamicamente apenas aos filtros aplicados pelo usuário nos visuais.',
      'A Medida é avaliada em tempo de consulta conforme o contexto de filtro do visual, economizando memória; a Coluna Calculada é calculada linha a linha no refresh.',
      'A função CALCULATE não pode modificar contextos de filtro em medidas DAX.',
      'Medidas não podem ser exibidas em cartões ou gráficos de barras.'
    ],
    correct_answer: 'C',
    explanation: 'Colunas calculadas consomem memória RAM/disco (avaliadas no contexto de linha no refresh). Medidas avaliam dinamicamente no contexto de filtro da consulta.'
  },
  // B8 — Inteligência de Decisão & Setor Público (1 questão)
  {
    id: 22,
    subject: 'B8 · Inteligência de Decisão & Setor Público',
    topic: 'Eficácia vs Eficiência vs Efetividade',
    banca: 'FGV',
    year: 2025,
    statement: 'Um programa do setor público atingiu 100% da meta de fiscalizações planejadas com 20% menos custo orçamentário, porém não reduziu a taxa de fraudes financeiras na sociedade. Segundo a gestão pública, o programa apresentou:',
    options: [
      'Alta efetividade e baixa eficiência.',
      'Alta eficácia e alta eficiência, mas baixa efetividade.',
      'Baixa eficácia e alta efetividade.',
      'Apenas efetividade operacional.',
      'Nenhuma das três dimensões.'
    ],
    correct_answer: 'B',
    explanation: 'Eficácia = atingir a meta (100% fiscalizações). Eficiência = otimizar recursos (-20% custo). Efetividade = impacto real na sociedade (não reduziu fraudes).'
  },
  // G2 — Língua Inglesa Técnica (1 questão)
  {
    id: 23,
    subject: 'Língua Inglesa Técnica (FGV)',
    topic: 'Compreensão de Texto Econômico/IA',
    banca: 'FGV',
    year: 2026,
    statement: 'Read the excerpt: "Central banks must balance the efficiency gains of AI-driven supervision against the opacity of black-box models, ensuring accountability remains anchored in human oversight." According to the text, human oversight is required to:',
    options: [
      'Replace all statistical models with manual spreadsheets.',
      'Guarantee accountability despite the lack of transparency in opaque AI models.',
      'Eliminate efficiency gains in financial supervision.',
      'Conceal model decisions from regulated institutions.',
      'Accelerate the deployment of unverified black-box systems.'
    ],
    correct_answer: 'B',
    explanation: 'O trecho afirma que a supervisão humana ("human oversight") é necessária para manter a responsabilização ("accountability") diante da opacidade dos modelos caixa-preta.'
  },
  // G3 — Raciocínio Lógico-Matemático (1 questão)
  {
    id: 24,
    subject: 'Raciocínio Lógico-Matemático (RLM)',
    topic: 'Equivalência & Negação Lógica',
    banca: 'FGV',
    year: 2026,
    statement: 'A negação lógica correta da proposição "Se o modelo apresenta data leakage, então a métrica de teste está inflada" é:',
    options: [
      'Se o modelo não apresenta data leakage, então a métrica de teste não está inflada.',
      'O modelo apresenta data leakage e a métrica de teste NÃO está inflada.',
      'O modelo não apresenta data leakage ou a métrica de teste está inflada.',
      'Se a métrica de teste não está inflada, então o modelo não apresenta data leakage.',
      'O modelo não apresenta data leakage e a métrica de teste não está inflada.'
    ],
    correct_answer: 'B',
    explanation: 'Regra do MANÉ: negação de "P → Q" é "P ∧ ¬Q" (Mantém a primeira E Nega a segunda).'
  }
];

export const SEED_FLASHCARDS = [
  // B4 — Estatística & Econometria
  { id: 'fc_b4_1', subject: 'B4 · Probabilidade, Estatística & Econometria', front: 'Fórmula do Teorema de Bayes', back: 'P(A|B) = [P(B|A) · P(A)] / P(B). Essencial para fraude/risco quando a taxa base P(A) é muito baixa.', legal_ref: 'B4 · Probabilidade' },
  { id: 'fc_b4_2', subject: 'B4 · Probabilidade, Estatística & Econometria', front: 'O que é (e o que NÃO é) o p-valor?', back: 'É a probabilidade de observar um resultado tão ou mais extremo supondo H0 verdadeira. NÃO é P(H0 verdadeira).', legal_ref: 'B4 · Inferência' },
  { id: 'fc_b4_3', subject: 'B4 · Probabilidade, Estatística & Econometria', front: 'Diferença entre Erro Tipo I (α) e Erro Tipo II (β)', back: 'Tipo I (α): rejeitar H0 sendo verdadeira (falso positivo). Tipo II (β): não rejeitar H0 sendo falsa (falso negativo). Poder = 1 − β.', legal_ref: 'B4 · Testes de Hipóteses' },
  { id: 'fc_b4_4', subject: 'B4 · Probabilidade, Estatística & Econometria', front: 'Multicolinearidade (VIF > 10): qual o efeito no MQO?', back: 'NÃO enviesa os coeficientes nem as previsões, mas INFLA os erros-padrão (t baixo com R² alto e F significativo).', legal_ref: 'B4 · Econometria' },
  { id: 'fc_b4_5', subject: 'B4 · Probabilidade, Estatística & Econometria', front: 'Heterocedasticidade vs Autocorrelação nos resíduos', back: 'Heterocedasticidade: variância não constante (corrigida com erros robustos White). Autocorrelação: resíduos correlacionados no tempo (Durbin-Watson / Newey-West).', legal_ref: 'B4 · Econometria' },
  { id: 'fc_b4_6', subject: 'B4 · Probabilidade, Estatística & Econometria', front: 'Premissa central do DiD (Diferenças-em-Diferenças)', back: 'Tendências Paralelas (sem o tratamento, tratado e controle evoluiriam na mesma inclinação). Permite níveis iniciais distintos.', legal_ref: 'B4 · Inferência Causal' },
  { id: 'fc_b4_7', subject: 'B4 · Probabilidade, Estatística & Econometria', front: 'PSM vs RDD na inferência causal', back: 'PSM: pareia tratados e controles por escore de propensão (observáveis + suporte comum). RDD: explora descontinuidade em um cutoff/limiar regulatório (LATE).', legal_ref: 'B4 · Inferência Causal' },
  { id: 'fc_b4_8', subject: 'B4 · Probabilidade, Estatística & Econometria', front: 'Kaplan-Meier vs Modelo de Cox (Sobrevivência)', back: 'Kaplan-Meier: estimador não paramétrico da curva de sobrevivência com dados censurados. Cox: semiparamétrico de riscos proporcionais com covariáveis.', legal_ref: 'B4 · Sobrevivência' },
  { id: 'fc_b4_9', subject: 'B4 · Probabilidade, Estatística & Econometria', front: 'Teoria de Valores Extremos (EVT): GEV vs GPD (POT)', back: 'GEV (Blocos Máximos): modela máximos por período (Gumbel/Fréchet/Weibull). GPD/Pareto (POT — Peaks Over Threshold): modela excessos acima de um limiar.', legal_ref: 'B4 · Valores Extremos (Bacen!)' },
  // B1 — SQL & Arquitetura
  { id: 'fc_b1_1', subject: 'B1 · Arquitetura, Modelagem & Bancos de Dados (SQL)', front: 'ROW_NUMBER() vs RANK() vs DENSE_RANK()', back: 'ROW_NUMBER: 1,2,3 (sem empate). RANK: 1,1,3 (pula). DENSE_RANK: 1,1,2 (não pula).', legal_ref: 'B1 · SQL Window Functions' },
  { id: 'fc_b1_2', subject: 'B1 · Arquitetura, Modelagem & Bancos de Dados (SQL)', front: 'Star Schema vs Snowflake Schema', back: 'Star: dimensões desnormalizadas (menos JOINs, consulta mais rápida). Snowflake: dimensões normalizadas (menos redundância, mais JOINs).', legal_ref: 'B1 · Modelagem Dimensional' },
  { id: 'fc_b1_3', subject: 'B1 · Arquitetura, Modelagem & Bancos de Dados (SQL)', front: 'SCD Tipo 1 vs Tipo 2 vs Tipo 3', back: 'Tipo 1: sobrescreve (sem histórico). Tipo 2: nova linha + vigência (histórico total). Tipo 3: coluna "valor anterior" (1 mudança).', legal_ref: 'B1 · DW / Auditoria' },
  { id: 'fc_b1_4', subject: 'B1 · Arquitetura, Modelagem & Bancos de Dados (SQL)', front: 'Data Lake vs Data Lakehouse vs Data Mesh', back: 'Lake: schema-on-read bruto. Lakehouse: Lake + metadados ACID (Delta/Iceberg). Mesh: arquitetura descentralizada por domínios ("dados como produto").', legal_ref: 'B1 · Arquitetura Moderna' },
  { id: 'fc_b1_5', subject: 'B1 · Arquitetura, Modelagem & Bancos de Dados (SQL)', front: 'Teorema CAP (Bancos Distribuídos)', back: 'Diante de partição de rede (P), o sistema escolhe entre Consistência (CP) ou Disponibilidade (AP). Nunca os 3 juntos durante partição.', legal_ref: 'B1 · NoSQL & Distribuídos' },
  // B6 — ML, IA Generativa & MLOps
  { id: 'fc_b6_1', subject: 'B6 · Machine Learning, Ciência de Dados & IA (LLMs/RAG)', front: 'Por que usar PR-AUC em vez de ROC-AUC em fraudes?', back: 'Sob classes muito desbalanceadas (< 1%), ROC-AUC fica otimista pelo excesso de Verdadeiros Negativos. PR-AUC foca em Precision e Recall da classe rara.', legal_ref: 'B6 · Métricas' },
  { id: 'fc_b6_2', subject: 'B6 · Machine Learning, Ciência de Dados & IA (LLMs/RAG)', front: 'Onde aplicar StandardScaler e SMOTE para evitar Data Leakage?', back: 'EXCLUSIVAMENTE dentro do conjunto de treino (em cada fold da validação cruzada via Pipeline). Jamais no dataset inteiro antes do split.', legal_ref: 'B6 · Validação' },
  { id: 'fc_b6_3', subject: 'B6 · Machine Learning, Ciência de Dados & IA (LLMs/RAG)', front: 'Componentes essenciais de um RAG sem alucinação', back: 'Chunking semântico (300–800 tokens) + overlap (10–20%) + busca híbrida (BM25 + vetorial) + reranking + top-k enxuto + grounding/citações + metadados.', legal_ref: 'B6 · IA Generativa' },
  { id: 'fc_b6_4', subject: 'B6 · Machine Learning, Ciência de Dados & IA (LLMs/RAG)', front: 'Data Drift vs Concept Drift', back: 'Data Drift (covariate shift): muda distribuição P(X). Concept Drift: muda a relação P(Y|X) entre features e alvo.', legal_ref: 'B6 · MLOps' },
  { id: 'fc_b6_5', subject: 'B6 · Machine Learning, Ciência de Dados & IA (LLMs/RAG)', front: 'SHAP vs LIME (Explicabilidade)', back: 'SHAP: valores de Shapley (teoria dos jogos), aditivo, consistente, local e global. LIME: modelo substituto linear local, mais instável.', legal_ref: 'B6 · XAI' },
  // B3 — Engenharia de Dados
  { id: 'fc_b3_1', subject: 'B3 · Engenharia, Integração & Processamento de Dados', front: 'Apache Spark: o que é lazy evaluation e por que ajuda?', back: 'Transformações só montam o DAG; a execução ocorre apenas em uma action (count/write). Permite otimização Catalyst, predicate pushdown e menos shuffle.', legal_ref: 'B3 · Big Data' },
  { id: 'fc_b3_2', subject: 'B3 · Engenharia, Integração & Processamento de Dados', front: 'O que garante reexecução segura no Airflow?', back: 'DAGs e tarefas idempotentes (ex.: overwrite por partição ou MERGE/upsert em vez de append simples).', legal_ref: 'B3 · Orquestração' },
  { id: 'fc_b3_3', subject: 'B3 · Engenharia, Integração & Processamento de Dados', front: 'Por que Parquet é melhor que CSV para Analytics?', back: 'Formato colunar, compressão superior, preservação de tipos/esquema e leitura apenas das colunas necessárias (projection pushdown).', legal_ref: 'B3 · Armazenamento' },
  // B5 — BI & DAX
  { id: 'fc_b5_1', subject: 'B5 · Análise, BI & Visualização (Power BI, DAX, KPIs)', front: 'CALCULATE no DAX (Power BI)', back: 'Função mais poderosa do DAX: avalia uma expressão em um contexto de filtro modificado (adicionando, substituindo ou removendo filtros).', legal_ref: 'B5 · DAX' },
  // B7 — Governança & LGPD
  { id: 'fc_b7_1', subject: 'B7 · Governança (DAMA), Qualidade, LGPD & IA Responsável', front: 'Data Owner vs Data Steward (DAMA-DMBOK)', back: 'Owner: executivo/negócio, responde por políticas e acessos. Steward: operacional, cuida da qualidade diária, catálogo e metadados.', legal_ref: 'B7 · DAMA-DMBOK' },
  { id: 'fc_b7_2', subject: 'B7 · Governança (DAMA), Qualidade, LGPD & IA Responsável', front: 'LGPD: Anonimização vs Pseudonimização', back: 'Anonimização: irreversível (sai do escopo da LGPD). Pseudonimização: reversível com informação adicional separada (CONTINUA sendo dado pessoal).', legal_ref: 'B7 · LGPD art. 12 / art. 13' },
  // Gerais — Legislação & Português
  { id: 'fc_g4_1', subject: 'Legislação & Ética (Leis 8.112, 8.429, 12.846)', front: 'Lei 8.429/92 após Lei 14.230/21: existe improbidade culposa?', back: 'NÃO! Todas as modalidades de improbidade (arts. 9º, 10 e 11) exigem exclusivamente DOLO específico.', legal_ref: 'Lei 8.429/92' },
  { id: 'fc_g4_2', subject: 'Legislação & Ética (Leis 8.112, 8.429, 12.846)', front: 'Natureza da responsabilidade na Lei 12.846/13 (Anticorrupção)', back: 'Responsabilidade OBJETIVA administrativa e civil da pessoa jurídica (independe de culpa/dolo). Leniência não exime reparação integral do dano.', legal_ref: 'Lei 12.846/13' },
  { id: 'fc_g1_1', subject: 'Língua Portuguesa (FGV)', front: 'Conjunções FGV: "conquanto" vs "porquanto"', back: 'Conquanto = concessão (= embora, ainda que, + subjuntivo). Porquanto = causa/explicação (= porque, já que).', legal_ref: 'G1 · Português FGV' }
];

// Ordenação inteligente de disciplinas para BACEN 2027
export function sortCareerSubjects(subjects, orderingMode = 'strategic_weight') {
  if (orderingMode === 'interleaved') {
    const heavyKeywords = ['estatística', 'econometria', 'bancos de dados', 'sql', 'machine learning', 'engenharia', 'lógico', 'programação'];
    const heavy = [];
    const light = [];

    subjects.forEach(s => {
      const isHeavy = heavyKeywords.some(k => s.name.toLowerCase().includes(k));
      if (isHeavy) heavy.push(s);
      else light.push(s);
    });

    const interleaved = [];
    const maxLen = Math.max(heavy.length, light.length);
    for (let i = 0; i < maxLen; i++) {
      if (heavy[i]) interleaved.push(heavy[i]);
      if (light[i]) interleaved.push(light[i]);
    }
    return interleaved;
  }

  return [...subjects].sort((a, b) => (a.wave || 1) - (b.wave || 1));
}

// Gerador de blocos suportando 3h (180m), 4h (240m) e 4.5h (270m - Modo Janeiro)
export function generateBlocksForCareer(careerId = BACEN_CAREER_ID, dailyHours = 4.5, orderingMode = 'strategic_weight') {
  const career = CAREERS_CATALOG[careerId] || CAREERS_CATALOG[BACEN_CAREER_ID];
  const parsed = parseFloat(dailyHours);
  const hours = !isNaN(parsed) && parsed > 0 ? parsed : 4.5;
  const totalMinutes = Math.round(hours * 60);

  let blockMinutes = 90;
  let theoryMinutes = 55;
  let questionsCount = 15;
  let reviewMinutes = 20;

  if (Math.abs(hours - 4) < 0.01) {
    blockMinutes = 80;
    theoryMinutes = 50;
    questionsCount = 20;
    reviewMinutes = 10;
  } else if (Math.abs(hours - 4.5) < 0.01) {
    // Modo 1 Janeiro: 05:00–06:30 (90m) + 18:00–20:00 (120m) + 21:30–22:30 (60m) = 270m (média 90m/bloco)
    blockMinutes = 90;
    theoryMinutes = 55;
    questionsCount = 20;
    reviewMinutes = 15;
  } else if (Math.abs(hours - 3) < 0.01) {
    blockMinutes = 90;
    theoryMinutes = 55;
    questionsCount = 15;
    reviewMinutes = 15;
  } else {
    blockMinutes = Math.max(45, Math.round(totalMinutes / 2));
  }

  const sortedSubjects = sortCareerSubjects(career.subjects, orderingMode);

  return sortedSubjects.map((sub, idx) => ({
    id: `b_${career.id}_${sub.id || idx + 1}`,
    subject_id: sub.id,
    code: sub.code,
    module: sub.module,
    subject: sub.name,
    duration_minutes: blockMinutes,
    focus: sub.weight,
    color: sub.color,
    wave: sub.wave || 1,
    level: sub.level,
    questions_weight: sub.questions,
    strategy: sub.strategy,
    theory_minutes: theoryMinutes,
    questions_count: questionsCount,
    review_minutes: reviewMinutes
  }));
}

export const CYCLE_MODELS = {
  meirelles: {
    id: 'meirelles',
    name: '1. Clássico Proporcional por Blocos (Alexandre Meirelles)',
    shortName: 'Clássico Meirelles',
    badge: 'Mais Utilizado por Aprovados',
    description: 'Rotação contínua pelas 12 matérias do BACEN 2027 ponderadas por peso real FGV e nível atual.',
    bestFor: 'Qualquer fase da preparação (93 dias)',
    focus: 'Priorização do Núcleo Duro (B4, B1, B6, B3) + prática intercalada',
    blocks: generateBlocksForCareer(BACEN_CAREER_ID, 4.5)
  },
  ebbinghaus: {
    id: 'ebbinghaus',
    name: '2. Contínuo com Revisão Espaçada (D+1, D+7, D+30)',
    shortName: 'Curva de Ebbinghaus',
    badge: 'Retenção de Longo Prazo',
    description: 'Avança no conteúdo novo com disparos automáticos de revisões ativas em 24h, 7d e 30d.',
    bestFor: 'Estatística, Leis 8.112/8.429/12.846, LGPD e DAMA',
    focus: 'Interrupção sistemática da curva de esquecimento',
    blocks: generateBlocksForCareer(BACEN_CAREER_ID, 4.5).slice(0, 4)
  },
  diogo_moreira: {
    id: 'diogo_moreira',
    name: '3. Grupos de Revisão Cumulativa via Questões (Diogo Moreira)',
    shortName: 'Grupos Cumulativos (A/B/C/D)',
    badge: 'Cursos em PDF (Gran)',
    description: 'PDFs estudados são distribuídos em Grupos rotativos (A, B, C, D) para baterias FGV contínuas.',
    bestFor: 'Estudo pelos PDFs pós-edital do Gran Concursos',
    focus: 'Manter contato permanente com Estatística e SQL sem reler teoria inteira',
    blocks: [
      { id: 'dm1', subject: 'B4 · Probabilidade, Estatística & Econometria', duration_minutes: 90, focus: 'Avanço Teórico: Escada do Zero', color: '#ef4444', theory_minutes: 55, questions_count: 15, review_minutes: 15 },
      { id: 'dm2', subject: 'Grupo A (Revisão FGV)', duration_minutes: 60, focus: 'Bateria Questões: B4 + Português FGV', color: '#6366f1', theory_minutes: 0, questions_count: 20, review_minutes: 10 },
      { id: 'dm3', subject: 'B1 · Arquitetura, Modelagem & Bancos de Dados (SQL)', duration_minutes: 90, focus: 'Avanço Teórico: CTE/Window/Lakehouse', color: '#3b82f6', theory_minutes: 50, questions_count: 15, review_minutes: 15 },
      { id: 'dm4', subject: 'Grupo B (Revisão FGV)', duration_minutes: 60, focus: 'Bateria Questões: B6 ML/RAG + B7 LGPD', color: '#8b5cf6', theory_minutes: 0, questions_count: 20, review_minutes: 10 }
    ]
  },
  sessao_4_etapas: {
    id: 'sessao_4_etapas',
    name: '4. Ciclo Fixo de 4 Etapas Diárias (Sessão Integrada)',
    shortName: 'Sessão 4 Etapas',
    badge: 'Máximo Rendimento Diário',
    description: '1. Aquecimento Flashcards (15m) → 2. Teoria Ativa PDF (50m) → 3. Prática FGV (40m) → 4. Metacognição (15m).',
    bestFor: 'Bloco matinal (05:00–06:30) ou noite cheia',
    focus: 'Recuperação ativa e aprendizado orientado ao erro',
    stages: [
      { stage: 1, name: 'Aquecimento Flashcards', duration: 15, desc: 'Revisão rápida no Anki/Metrô dos tópicos anteriores' },
      { stage: 2, name: 'Estudo Teórico Ativo', duration: 50, desc: 'Leitura focada de PDF com marcação óptica' },
      { stage: 3, name: 'Prática de Questões FGV', duration: 40, desc: 'Resolução com justificativa técnica e foco em pegadinhas' },
      { stage: 4, name: 'Metacognição no Caderno', duration: 15, desc: 'Registro cirúrgico de erros e lacunas' }
    ],
    blocks: generateBlocksForCareer(BACEN_CAREER_ID, 4.5).slice(0, 4).map(b => ({ ...b, duration_minutes: 120 }))
  },
  maturacao: {
    id: 'maturacao',
    name: '5. Maturação Progressiva (3 Fases BACEN 2027)',
    shortName: '3 Fases BACEN',
    badge: 'Arquitetura 13 Semanas',
    description: 'Fase 1: Base Cirúrgica 80/20 (06/01–16/02) → Fase 2: Aprofundamento + Discursivas (17/02–21/03) → Fase 3: Reta Final & Simulados FGV (22/03–08/04).',
    bestFor: 'Janela exata de 93 dias até 11/04/2027',
    focus: 'Evolução dirigida da base zero em Estatística até resistência de 9h de prova',
    currentPhase: 1,
    phases: [
      { phase: 1, name: 'Fase 1: Base Cirúrgica 80/20 (06/01–16/02)', active: true, subjects: ['B4 · Estatística (do zero)', 'B1 · SQL/Modelagem', 'B6 · ML/RAG', 'Português FGV', 'Leis 8.112/8.429/12.846'] },
      { phase: 2, name: 'Fase 2: Aprofundamento + Discursivas (17/02–21/03)', active: false, subjects: ['B3 · Spark/Kafka/Airflow', 'B7 · DAMA/LGPD', 'B5 · DAX/BI', 'B2 · Python/Docker', 'B8 · Setor Público'] },
      { phase: 3, name: 'Fase 3: Reta Final & Simulados FGV (22/03–08/04)', active: false, subjects: ['Simulados 9h (5h + 4h)', 'Caderno de Erros < 70%', 'Revisão Fórmulas & Decorebas'] }
    ],
    blocks: generateBlocksForCareer(BACEN_CAREER_ID, 4.5).slice(0, 4)
  }
};

function scanBacenMaterials() {
  const bacenDir = path.join(PROJECT_ROOT, 'conteudo_pdfs_estudo', 'bacen_2027');
  if (!fs.existsSync(bacenDir)) return [];

  const found = [];
  let idCounter = 1;

  const scanDir = (currentPath) => {
    const entries = fs.readdirSync(currentPath, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
    for (const entry of entries) {
      const full = path.join(currentPath, entry.name);
      if (entry.isDirectory()) {
        scanDir(full);
      } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.pdf')) {
        const stats = fs.statSync(full);
        const relativePath = path.relative(PROJECT_ROOT, full).replace(/\\/g, '/');
        const meta = BACEN_PDF_METADATA[entry.name] || {};
        const fallbackTitle = entry.name.replace(/\.pdf$/i, '').replace(/_/g, ' ');
        const isGran = relativePath.includes('/curso_gran/');
        const defaultSubject = isGran ? 'B4 · Probabilidade, Estatística & Econometria' : 'Simulados FGV · Dados';

        found.push({
          id: idCounter++,
          title: meta.title || fallbackTitle,
          subject: meta.subject || defaultSubject,
          relativePath,
          fileName: entry.name,
          fileSize: stats.size,
          totalPages: meta.totalPages || 25,
          currentPage: 1,
          lastStudiedAt: new Date().toISOString()
        });
      }
    }
  };

  try {
    scanDir(bacenDir);
  } catch (err) {
    console.warn('[V2 Database] Erro ao escanear PDFs BACEN:', err.message);
  }

  // Coloca Edital primeiro e CVM 2024 Tarde logo em seguida (Diagnóstico Sprint 1)
  const orderPriority = (m) => {
    if (m.fileName === 'edital_auditor_bacen_2026.pdf') return 0;
    if (m.fileName === 'cvm2024_p7_tarde.pdf') return 1;
    if (m.fileName === 'cvm2024_p7_manha.pdf') return 2;
    if (m.fileName === 'tjrj2026_cd.pdf') return 3;
    if (m.fileName === 'tjrj2026_ia.pdf') return 4;
    if (m.fileName === 'mpees2026_cd.pdf') return 5;
    if (m.fileName === 'algo2026_cd.pdf') return 6;
    if (m.fileName === 'epe2024_cd.pdf') return 7;
    return 10;
  };

  return found
    .sort((a, b) => orderPriority(a) - orderPriority(b))
    .map((m, idx) => ({ ...m, id: idx + 1 }));
}

export function resolveMaterialPath(mat) {
  if (!mat) return null;
  if (mat.relativePath && typeof mat.relativePath === 'string') {
    return path.resolve(PROJECT_ROOT, mat.relativePath);
  }
  if (mat.filePath && typeof mat.filePath === 'string') {
    return path.resolve(mat.filePath);
  }
  return null;
}

function createDefaultState() {
  return {
    user: {
      name: 'Candidato BACEN',
      career_id: BACEN_CAREER_ID,
      target_exam: CAREERS_CATALOG[BACEN_CAREER_ID].name,
      daily_goal_minutes: 270,
      daily_hours_preset: 4.5,
      target_exam_date: BACEN_EXAM_DATE,
      ordering_mode: 'strategic_weight',
      streak_days: 1,
      total_xp: 0,
      theme: 'dark'
    },
    active_cycle_model_id: 'meirelles',
    cycle_models_state: {
      meirelles: { current_block_index: 0, total_completed_blocks: 0 },
      ebbinghaus: { current_block_index: 0, total_completed_blocks: 0 },
      diogo_moreira: { current_block_index: 0, total_completed_blocks: 0 },
      sessao_4_etapas: { current_block_index: 0, current_stage: 1, total_completed_sessions: 0 },
      maturacao: { current_block_index: 0, current_phase: 1, total_completed_blocks: 0 }
    },
    bacen_plan: JSON.parse(JSON.stringify(DEFAULT_BACEN_PLAN)),
    scheduled_reviews: [],
    materials: [],
    highlights: [],
    questions: [],
    answers: [],
    error_notebook: [],
    flashcards: [],
    study_logs: [],
    gold_standard_essays: JSON.parse(JSON.stringify(DEFAULT_GOLD_STANDARD_ESSAYS))
  };
}

function normalizeOptionsToStrings(options) {
  if (!Array.isArray(options) || options.length === 0) {
    return ['Opção A', 'Opção B', 'Opção C', 'Opção D', 'Opção E'];
  }
  return options.map((opt) => {
    if (typeof opt === 'string') return opt;
    if (opt && typeof opt === 'object' && typeof opt.text === 'string') return opt.text;
    return String(opt ?? '');
  });
}

function getTodayIsoInSaoPaulo() {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Sao_Paulo',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).format(new Date());
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

function diffDaysBetweenIsoDates(startIso, endIso) {
  const [y1, m1, d1] = startIso.split('-').map(Number);
  const [y2, m2, d2] = endIso.split('-').map(Number);
  const utc1 = Date.UTC(y1, (m1 || 1) - 1, d1 || 1);
  const utc2 = Date.UTC(y2, (m2 || 1) - 1, d2 || 1);
  return Math.max(0, Math.round((utc2 - utc1) / (1000 * 60 * 60 * 24)));
}

class LocalV2Database {
  constructor() {
    this.state = createDefaultState();
    this.load();
    this.migrateIfLegacy();
    this.seedDefaultsIfEmpty();
  }

  load() {
    try {
      if (fs.existsSync(DB_FILE)) {
        const raw = fs.readFileSync(DB_FILE, 'utf8');
        const parsed = JSON.parse(raw);
        this.state = {
          ...createDefaultState(),
          ...parsed,
          user: { ...createDefaultState().user, ...(parsed.user || {}) },
          cycle_models_state: { ...createDefaultState().cycle_models_state, ...(parsed.cycle_models_state || {}) }
        };
      } else {
        this.save();
      }
    } catch {
      console.warn('[V2 Database] Inicializando estado padrão BACEN 2027.');
      this.state = createDefaultState();
      this.save();
    }
  }

  migrateIfLegacy() {
    let changed = false;

    if (this.state.user.career_id !== BACEN_CAREER_ID) {
      this.state.user.career_id = BACEN_CAREER_ID;
      this.state.user.target_exam = CAREERS_CATALOG[BACEN_CAREER_ID].name;
      this.state.user.target_exam_date = BACEN_EXAM_DATE;
      this.state.user.daily_hours_preset = 4.5;
      this.state.user.daily_goal_minutes = 270;
      this.state.materials = [];
      this.state.questions = [];
      this.state.flashcards = [];
      this.state.gold_standard_essays = JSON.parse(JSON.stringify(DEFAULT_GOLD_STANDARD_ESSAYS));
      changed = true;
    }

    if (!this.state.bacen_plan || !Array.isArray(this.state.bacen_plan.sprints)) {
      this.state.bacen_plan = JSON.parse(JSON.stringify(DEFAULT_BACEN_PLAN));
      changed = true;
    }

    if (!Array.isArray(this.state.gold_standard_essays) || !this.state.gold_standard_essays.some(e => e.career_id === BACEN_CAREER_ID)) {
      this.state.gold_standard_essays = JSON.parse(JSON.stringify(DEFAULT_GOLD_STANDARD_ESSAYS));
      changed = true;
    }

    // Garante que materiais antigos com /home/joao ou analista_tributario sejam limpos
    if (Array.isArray(this.state.materials) && this.state.materials.some(m => (m.filePath || '').includes('/home/joao') || (m.relativePath || '').includes('analista_tributario'))) {
      this.state.materials = [];
      changed = true;
    }

    if (Array.isArray(this.state.questions)) {
      for (const q of this.state.questions) {
        if (Array.isArray(q.options) && q.options.some(o => typeof o !== 'string')) {
          q.options = normalizeOptionsToStrings(q.options);
          changed = true;
        }
      }
    }

    if (changed) {
      this.save();
    }
  }

  save() {
    try {
      const serialized = JSON.stringify(this.state, null, 2);
      const tmpFile = `${DB_FILE}.tmp`;
      fs.writeFileSync(tmpFile, serialized, 'utf8');
      fs.renameSync(tmpFile, DB_FILE);
    } catch (e) {
      console.error('[V2 Database] Erro ao persistir dados atomicamente:', e.message);
    }
  }

  seedDefaultsIfEmpty() {
    let changed = false;

    if (!Array.isArray(this.state.materials) || this.state.materials.length === 0) {
      const scanned = scanBacenMaterials();
      if (scanned.length > 0) {
        this.state.materials = scanned;
        changed = true;
      }
    }

    if (!Array.isArray(this.state.questions) || this.state.questions.length === 0) {
      this.state.questions = JSON.parse(JSON.stringify(SEED_QUESTIONS));
      changed = true;
    }

    if (!Array.isArray(this.state.flashcards) || this.state.flashcards.length === 0) {
      this.state.flashcards = SEED_FLASHCARDS.map(fc => ({
        ...fc,
        repetitions: 0,
        interval: 1,
        next_review_at: new Date().toISOString(),
        created_at: new Date().toISOString()
      }));
      changed = true;
    }

    if (changed) {
      this.save();
    }
  }

  syncCycleBlocks() {
    const hours = this.state.user.daily_hours_preset || 4.5;
    const mode = this.state.user.ordering_mode || 'strategic_weight';
    const blocks = generateBlocksForCareer(BACEN_CAREER_ID, hours, mode);
    CYCLE_MODELS.meirelles.blocks = blocks;
    CYCLE_MODELS.ebbinghaus.blocks = blocks.slice(0, 4);
    CYCLE_MODELS.sessao_4_etapas.blocks = blocks.slice(0, 4).map(b => ({ ...b, duration_minutes: 120 }));
    CYCLE_MODELS.maturacao.blocks = blocks.slice(0, 4);
  }

  // User & Carreira BACEN 2027
  getUser() {
    return {
      ...this.state.user,
      horizon: this.getExamHorizonInfo()
    };
  }

  getCareers() {
    return Object.values(CAREERS_CATALOG);
  }

  getExamHorizonInfo() {
    const examDateStr = this.state.user.target_exam_date || BACEN_EXAM_DATE;
    const todayStr = getTodayIsoInSaoPaulo();
    const daysRemaining = diffDaysBetweenIsoDates(todayStr, examDateStr);

    const parsedHours = parseFloat(this.state.user.daily_hours_preset);
    const dailyHours = !isNaN(parsedHours) && parsedHours > 0 ? parsedHours : 4.5;
    const totalAvailableHours = Math.round(daysRemaining * dailyHours);

    const career = CAREERS_CATALOG[BACEN_CAREER_ID];
    const blockMinutes = Math.abs(dailyHours - 4) < 0.01 ? 80 : 90;
    const singleCycleHours = (career.subjects.length * blockMinutes) / 60;
    const estimatedCycleLoops = singleCycleHours > 0 ? parseFloat((totalAvailableHours / singleCycleHours).toFixed(1)) : 0;

    return {
      examDate: examDateStr,
      daysRemaining,
      totalAvailableHours,
      estimatedCycleLoops,
      dailyHours,
      orderingMode: this.state.user.ordering_mode || 'strategic_weight',
      totalSubjects: career.subjects.length,
      singleCycleHours: parseFloat(singleCycleHours.toFixed(1))
    };
  }

  setCareer() {
    this.state.user.career_id = BACEN_CAREER_ID;
    this.state.user.target_exam = CAREERS_CATALOG[BACEN_CAREER_ID].name;
    this.syncCycleBlocks();
    this.save();
    return { user: this.getUser(), cycle: this.getCycleModels() };
  }

  setOrderingMode(mode = 'strategic_weight') {
    this.state.user.ordering_mode = mode === 'interleaved' ? 'interleaved' : 'strategic_weight';
    this.syncCycleBlocks();
    this.save();
    return this.getCycleModels();
  }

  setExamHorizon(targetDate) {
    if (targetDate && /^\d{4}-\d{2}-\d{2}$/.test(targetDate)) {
      this.state.user.target_exam_date = targetDate;
      this.save();
    }
    return this.getExamHorizonInfo();
  }

  generateCustomCycle(dailyHours = 4.5, _careerId = null, orderingMode = null, targetExamDate = null) {
    const parsed = parseFloat(dailyHours);
    const hours = Math.max(1, Math.min(8, !isNaN(parsed) ? parsed : 4.5));
    const mode = orderingMode || this.state.user.ordering_mode || 'strategic_weight';

    this.state.user.daily_hours_preset = hours;
    this.state.user.daily_goal_minutes = Math.round(hours * 60);
    this.state.user.career_id = BACEN_CAREER_ID;
    this.state.user.ordering_mode = mode === 'interleaved' ? 'interleaved' : 'strategic_weight';
    if (targetExamDate && /^\d{4}-\d{2}-\d{2}$/.test(targetExamDate)) {
      this.state.user.target_exam_date = targetExamDate;
    }

    this.syncCycleBlocks();
    this.save();

    return {
      daily_hours: hours,
      daily_goal_minutes: Math.round(hours * 60),
      career: CAREERS_CATALOG[BACEN_CAREER_ID],
      blocks: CYCLE_MODELS.meirelles.blocks,
      horizon: this.getExamHorizonInfo(),
      cycle: this.getCycleModels()
    };
  }

  updateUser(updates = {}) {
    const allowed = { ...updates };
    delete allowed.career_id; // 100% dedicado ao BACEN 2027
    this.state.user = { ...this.state.user, ...allowed };
    if (allowed.daily_hours_preset) {
      const h = parseFloat(allowed.daily_hours_preset);
      if (!isNaN(h) && h > 0) {
        this.state.user.daily_hours_preset = h;
        this.state.user.daily_goal_minutes = Math.round(h * 60);
        this.syncCycleBlocks();
      }
    }
    this.save();
    return this.getUser();
  }

  // Plano Mestre BACEN 2027 (Sprints, Rotinas, Escada B4, Checklist)
  getBacenPlan() {
    if (!this.state.bacen_plan) {
      this.state.bacen_plan = JSON.parse(JSON.stringify(DEFAULT_BACEN_PLAN));
      this.save();
    }
    return {
      ...this.state.bacen_plan,
      horizon: this.getExamHorizonInfo(),
      career: CAREERS_CATALOG[BACEN_CAREER_ID]
    };
  }

  setRoutineMode(mode) {
    if (!this.state.bacen_plan) this.state.bacen_plan = JSON.parse(JSON.stringify(DEFAULT_BACEN_PLAN));
    const targetMode = mode === 'modo_fev_abr' ? 'modo_fev_abr' : 'modo_janeiro';
    this.state.bacen_plan.routine_mode = targetMode;
    const routineHours = this.state.bacen_plan.routines[targetMode]?.dailyHours || 4.5;
    this.state.user.daily_hours_preset = routineHours;
    this.state.user.daily_goal_minutes = Math.round(routineHours * 60);
    this.syncCycleBlocks();
    this.save();
    return this.getBacenPlan();
  }

  updateSprintStatus(sprintId, requestedStatus = null) {
    if (!this.state.bacen_plan) this.state.bacen_plan = JSON.parse(JSON.stringify(DEFAULT_BACEN_PLAN));
    const sprint = this.state.bacen_plan.sprints.find(s => s.id === sprintId);
    if (!sprint) return null;

    const cycle = ['planejada', 'em_andamento', 'concluida'];
    if (requestedStatus && cycle.includes(requestedStatus)) {
      sprint.status = requestedStatus;
    } else {
      const nextIdx = (cycle.indexOf(sprint.status) + 1) % cycle.length;
      sprint.status = cycle[nextIdx];
    }
    if (sprint.status === 'concluida') {
      this.state.user.total_xp += 50;
    }
    this.save();
    return this.getBacenPlan();
  }

  toggleLadderItem(stepId, itemId) {
    if (!this.state.bacen_plan) this.state.bacen_plan = JSON.parse(JSON.stringify(DEFAULT_BACEN_PLAN));
    const step = this.state.bacen_plan.stats_ladder.find(s => s.id === stepId);
    if (!step) return null;
    const item = step.items.find(i => i.id === itemId);
    if (!item) return null;

    item.done = !item.done;
    if (item.done) this.state.user.total_xp += 15;
    this.save();
    return this.getBacenPlan();
  }

  toggleAdminChecklist(itemId) {
    if (!this.state.bacen_plan) this.state.bacen_plan = JSON.parse(JSON.stringify(DEFAULT_BACEN_PLAN));
    const item = this.state.bacen_plan.admin_checklist.find(i => i.id === itemId);
    if (!item) return null;

    item.done = !item.done;
    this.save();
    return this.getBacenPlan();
  }

  // Materiais & Grifos
  getMaterials() {
    return this.state.materials;
  }

  getMaterialById(id) {
    return this.state.materials.find(m => m.id === parseInt(id, 10));
  }

  updateMaterialProgress(id, page) {
    const mat = this.getMaterialById(id);
    if (mat) {
      mat.currentPage = page;
      mat.lastStudiedAt = new Date().toISOString();
      this.save();
    }
    return mat;
  }

  getHighlights(materialId) {
    return this.state.highlights.filter(h => h.material_id === parseInt(materialId, 10));
  }

  addHighlight(data) {
    const hl = {
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      material_id: parseInt(data.material_id, 10),
      page_number: parseInt(data.page_number, 10) || 1,
      text: data.text || '',
      color: data.color || 'yellow',
      rects: data.rects || [],
      note: data.note || '',
      created_at: new Date().toISOString()
    };
    this.state.highlights.push(hl);
    this.state.user.total_xp += 5;
    this.save();
    return hl;
  }

  deleteHighlight(id) {
    this.state.highlights = this.state.highlights.filter(h => h.id !== id);
    this.save();
    return true;
  }

  // Ingestão Inteligente de PDFs & RAG Local
  addMaterialWithKnowledge(materialData, aiKnowledge, generatedQuestions = [], generatedFlashcards = []) {
    const maxId = this.state.materials.reduce((max, m) => Math.max(max, m.id || 0), 0);
    const newId = maxId + 1;

    const newMaterial = {
      id: newId,
      title: materialData.title || materialData.fileName || `Apostila #${newId}`,
      subject: materialData.subject || 'B4 · Probabilidade, Estatística & Econometria',
      fileName: materialData.fileName,
      filePath: materialData.filePath,
      relativePath: materialData.relativePath || null,
      totalPages: materialData.totalPages || 1,
      currentPage: 1,
      lastStudiedAt: new Date().toISOString(),
      ai_knowledge: aiKnowledge || {
        summary: '',
        topics: [],
        banca_traps: [],
        legal_references: [],
        flashcards_count: generatedFlashcards.length,
        questions_count: generatedQuestions.length
      },
      chunks: materialData.chunks || []
    };

    this.state.materials.push(newMaterial);

    if (Array.isArray(generatedQuestions) && generatedQuestions.length > 0) {
      let nextQId = this.state.questions.reduce((max, q) => Math.max(max, q.id || 0), 0) + 1;
      for (const q of generatedQuestions) {
        this.state.questions.push({
          id: nextQId++,
          subject: newMaterial.subject,
          topic: q.topic || newMaterial.title,
          banca: 'FGV (IA BACEN)',
          year: 2027,
          statement: q.statement || q.question || 'Questão inédita gerada pela IA.',
          options: normalizeOptionsToStrings(q.options),
          correct_answer: q.correct_answer || 'A',
          explanation: q.explanation || 'Justificativa fundamentada nos conceitos do PDF.',
          difficulty: q.difficulty || 'Média',
          material_id: newId
        });
      }
    }

    if (Array.isArray(generatedFlashcards) && generatedFlashcards.length > 0) {
      for (const fc of generatedFlashcards) {
        this.state.flashcards.push({
          id: `${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
          material_id: newId,
          subject: newMaterial.subject,
          front: fc.front || fc.pergunta || 'Conceito chave',
          back: fc.back || fc.resposta || 'Definição e aplicação',
          legal_ref: fc.legal_ref || fc.artigo || '',
          repetitions: 0,
          interval: 1,
          next_review_at: new Date(Date.now() + 86400000).toISOString(),
          created_at: new Date().toISOString()
        });
      }
    }

    this.state.user.total_xp += 50;
    this.save();
    return newMaterial;
  }

  getMaterialKnowledge(id) {
    const mat = this.getMaterialById(id);
    if (!mat) return null;
    return {
      material_id: mat.id,
      title: mat.title,
      subject: mat.subject,
      ai_knowledge: mat.ai_knowledge,
      chunks_count: (mat.chunks || []).length,
      chunks: mat.chunks || [],
      flashcards: this.state.flashcards.filter(f => f.material_id === mat.id),
      questions: this.state.questions.filter(q => q.material_id === mat.id)
    };
  }

  searchMaterialChunks(id, query) {
    const mat = this.getMaterialById(id);
    if (!mat || !mat.chunks || mat.chunks.length === 0) return [];
    const words = (query || '').toLowerCase().split(/\s+/).filter(w => w.length > 2);

    return mat.chunks
      .map(c => {
        let score = 0;
        const textLower = (c.text || '').toLowerCase();
        words.forEach(w => {
          if (textLower.includes(w)) score += 1;
        });
        return { ...c, score };
      })
      .filter(c => c.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
  }

  // Flashcards & Revisão Espaçada (SM-2 simplificado)
  getFlashcards(subject) {
    if (!subject) return this.state.flashcards;
    return this.state.flashcards.filter(f => f.subject.toLowerCase().includes(subject.toLowerCase()));
  }

  reviewFlashcard(id, quality = 'good') {
    const card = this.state.flashcards.find(f => String(f.id) === String(id));
    if (!card) return null;

    if (quality === 'again') {
      card.interval = 1;
      card.repetitions = 0;
      card.next_review_at = new Date(Date.now() + 86400000).toISOString();
    } else {
      card.repetitions = (card.repetitions || 0) + 1;
      card.interval = Math.min(60, Math.max(1, (card.interval || 1) * 2));
      card.next_review_at = new Date(Date.now() + card.interval * 86400000).toISOString();
      this.state.user.total_xp += 5;
    }

    card.last_reviewed_at = new Date().toISOString();
    this.save();
    return { flashcard: card, total_xp: this.state.user.total_xp };
  }

  // Questões, Treino & Caderno de Erros
  getQuestions(subject) {
    if (!subject) return this.state.questions;
    return this.state.questions.filter(q => q.subject.toLowerCase().includes(subject.toLowerCase()));
  }

  recordAnswer(data) {
    const isCorrect = data.chosen_option === data.correct_answer;
    const rec = {
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      question_id: data.question_id,
      subject: data.subject || 'Geral',
      chosen_option: data.chosen_option,
      is_correct: isCorrect,
      answered_at: new Date().toISOString()
    };
    this.state.answers.push(rec);

    if (isCorrect) {
      this.state.user.total_xp += 10;
    } else {
      const existing = this.state.error_notebook.find(e => e.question_id === data.question_id);
      if (existing) {
        existing.chosen_option = data.chosen_option;
        existing.status = 'revisar';
        existing.next_review_at = new Date(Date.now() + 86400000).toISOString();
      } else {
        this.state.error_notebook.push({
          id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          question_id: data.question_id,
          subject: data.subject || 'Geral',
          statement: data.statement || '',
          chosen_option: data.chosen_option,
          correct_answer: data.correct_answer,
          explanation: data.explanation || '',
          status: 'revisar',
          repetitions: 0,
          next_review_at: new Date(Date.now() + 86400000).toISOString()
        });
      }
    }
    this.save();
    return { is_correct: isCorrect, xp_awarded: isCorrect ? 10 : 0 };
  }

  addManualError(data) {
    const existing = this.state.error_notebook.find(e => String(e.question_id) === String(data.question_id));
    if (existing) {
      existing.status = 'revisar';
      if (data.chosen_option) existing.chosen_option = data.chosen_option;
      this.save();
      return existing;
    }

    const item = {
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      question_id: data.question_id,
      subject: data.subject || 'Geral',
      statement: data.statement || '',
      chosen_option: data.chosen_option || '-',
      correct_answer: data.correct_answer || '',
      explanation: data.explanation || '',
      status: 'revisar',
      repetitions: 0,
      next_review_at: new Date(Date.now() + 86400000).toISOString()
    };
    this.state.error_notebook.push(item);
    this.save();
    return item;
  }

  markErrorMastered(errorId) {
    const item = this.state.error_notebook.find(e => String(e.id) === String(errorId));
    if (!item) return null;
    item.status = 'dominado';
    item.repetitions = (item.repetitions || 0) + 1;
    item.mastered_at = new Date().toISOString();
    this.state.user.total_xp += 15;
    this.save();
    return { error: item, total_xp: this.state.user.total_xp };
  }

  getErrorNotebook() {
    return this.state.error_notebook;
  }

  // Estatísticas reais para o Dashboard
  getDashboardStats() {
    const career = CAREERS_CATALOG[BACEN_CAREER_ID];
    const plan = this.state.bacen_plan || DEFAULT_BACEN_PLAN;

    const sprintsTotal = plan.sprints.length;
    const sprintsCompleted = plan.sprints.filter(s => s.status === 'concluida').length;

    const ladderItems = plan.stats_ladder.flatMap(s => s.items);
    const ladderDone = ladderItems.filter(i => i.done).length;

    const checklistItems = plan.admin_checklist;
    const checklistDone = checklistItems.filter(i => i.done).length;

    const pendingErrors = this.state.error_notebook.filter(e => e.status !== 'dominado').length;
    const masteredErrors = this.state.error_notebook.filter(e => e.status === 'dominado').length;

    const subjectStats = career.subjects.map(sub => {
      const subQuestions = this.state.questions.filter(q => q.subject === sub.name);
      const subQIds = new Set(subQuestions.map(q => q.id));
      const subAnswers = this.state.answers.filter(a => a.subject === sub.name || subQIds.has(a.question_id));
      const correct = subAnswers.filter(a => a.is_correct).length;
      const total = subAnswers.length;
      const accuracy = total > 0 ? Math.round((correct / total) * 100) : null;
      const flashcardsCount = this.state.flashcards.filter(f => f.subject === sub.name).length;

      return {
        id: sub.id,
        code: sub.code,
        module: sub.module,
        name: sub.name,
        questionsCount: sub.questions,
        bankQuestions: subQuestions.length,
        flashcardsCount,
        level: sub.level,
        wave: sub.wave,
        color: sub.color,
        answered: total,
        correct,
        accuracy
      };
    });

    // Atividade por dia no mês atual (respostas, grifos e revisões)
    const todayIso = getTodayIsoInSaoPaulo();
    const [yearStr, monthStr] = todayIso.split('-');
    const year = parseInt(yearStr, 10);
    const month = parseInt(monthStr, 10);
    const daysInMonth = new Date(year, month, 0).getDate();
    const dayCounts = {};

    const bump = (isoStr) => {
      if (!isoStr || typeof isoStr !== 'string') return;
      const datePart = isoStr.slice(0, 10);
      if (datePart.startsWith(`${yearStr}-${monthStr}-`)) {
        const d = parseInt(datePart.slice(8, 10), 10);
        dayCounts[d] = (dayCounts[d] || 0) + 1;
      }
    };

    this.state.answers.forEach(a => bump(a.answered_at));
    this.state.highlights.forEach(h => bump(h.created_at));
    this.state.flashcards.forEach(f => bump(f.last_reviewed_at));

    const heatmapDays = Array.from({ length: daysInMonth }, (_, i) => ({
      day: i + 1,
      count: dayCounts[i + 1] || 0
    }));

    const totalAnswered = this.state.answers.length;
    const totalCorrect = this.state.answers.filter(a => a.is_correct).length;

    return {
      monthLabel: `${monthStr}/${yearStr}`,
      total_xp: this.state.user.total_xp || 0,
      streak_days: this.state.user.streak_days || 1,
      totalAnswered,
      totalCorrect,
      overallAccuracy: totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : null,
      materialsCount: this.state.materials.length,
      flashcardsCount: this.state.flashcards.length,
      pendingErrors,
      masteredErrors,
      sprintsCompleted,
      sprintsTotal,
      ladderDone,
      ladderTotal: ladderItems.length,
      checklistDone,
      checklistTotal: checklistItems.length,
      subjectStats,
      heatmapDays
    };
  }

  // Backup / Restauração de Estado (Desktop <-> Cloud Run / Celular)
  exportState() {
    return {
      exported_at: new Date().toISOString(),
      schema: 'gabarito-bacen-2027-v1',
      data: this.state
    };
  }

  importState(payload) {
    const incoming = payload?.data || payload;
    if (!incoming || typeof incoming !== 'object') {
      throw new Error('Payload de backup inválido.');
    }
    const base = createDefaultState();
    this.state = {
      ...base,
      ...incoming,
      user: {
        ...base.user,
        ...(incoming.user || {}),
        career_id: BACEN_CAREER_ID,
        target_exam: CAREERS_CATALOG[BACEN_CAREER_ID].name
      },
      bacen_plan: incoming.bacen_plan || base.bacen_plan,
      materials: Array.isArray(incoming.materials) && incoming.materials.length > 0 ? incoming.materials : this.state.materials,
      questions: Array.isArray(incoming.questions) && incoming.questions.length > 0 ? incoming.questions : this.state.questions,
      flashcards: Array.isArray(incoming.flashcards) && incoming.flashcards.length > 0 ? incoming.flashcards : this.state.flashcards,
      gold_standard_essays: Array.isArray(incoming.gold_standard_essays) && incoming.gold_standard_essays.length > 0
        ? incoming.gold_standard_essays
        : this.state.gold_standard_essays
    };
    this.syncCycleBlocks();
    this.save();
    return { success: true, user: this.getUser(), stats: this.getDashboardStats() };
  }

  // Os 5 Modelos de Ciclos
  getCycleModels() {
    this.syncCycleBlocks();
    const hours = this.state.user.daily_hours_preset || 4.5;
    const mode = this.state.user.ordering_mode || 'strategic_weight';

    return {
      active_model_id: this.state.active_cycle_model_id,
      active_career_id: BACEN_CAREER_ID,
      daily_hours: hours,
      ordering_mode: mode,
      horizon: this.getExamHorizonInfo(),
      models: Object.values(CYCLE_MODELS).map(m => {
        const modelState = this.state.cycle_models_state[m.id] || { current_block_index: 0, total_completed_blocks: 0 };
        return {
          ...m,
          current_block_index: Math.min(modelState.current_block_index || 0, Math.max(0, m.blocks.length - 1)),
          total_completed_blocks: modelState.total_completed_blocks || 0,
          current_stage: modelState.current_stage || 1,
          current_phase: modelState.current_phase || 1
        };
      }),
      scheduled_reviews: this.state.scheduled_reviews
    };
  }

  selectCycleModel(modelId) {
    if (CYCLE_MODELS[modelId]) {
      this.state.active_cycle_model_id = modelId;
      this.save();
    }
    return this.getCycleModels();
  }

  setActiveCycleBlock(blockIndex) {
    const modelId = this.state.active_cycle_model_id || 'meirelles';
    const model = CYCLE_MODELS[modelId];
    if (!model) return null;

    if (!this.state.cycle_models_state[modelId]) {
      this.state.cycle_models_state[modelId] = { current_block_index: 0, total_completed_blocks: 0 };
    }

    const idx = parseInt(blockIndex, 10);
    if (!isNaN(idx) && idx >= 0 && idx < model.blocks.length) {
      this.state.cycle_models_state[modelId].current_block_index = idx;
      this.save();
    }
    return this.getCycleModels();
  }

  advanceActiveCycleBlock() {
    const modelId = this.state.active_cycle_model_id || 'meirelles';
    const model = CYCLE_MODELS[modelId];
    if (!model) return null;

    if (!this.state.cycle_models_state[modelId]) {
      this.state.cycle_models_state[modelId] = { current_block_index: 0, total_completed_blocks: 0 };
    }

    const state = this.state.cycle_models_state[modelId];
    const finishedBlock = model.blocks[state.current_block_index] || model.blocks[0];
    state.current_block_index = (state.current_block_index + 1) % model.blocks.length;
    state.total_completed_blocks += 1;
    this.state.user.total_xp += 20;

    if (modelId === 'ebbinghaus' && finishedBlock) {
      this.state.scheduled_reviews.push({
        id: `${Date.now()}`,
        subject: finishedBlock.subject,
        topic: finishedBlock.focus,
        interval: 'D+1',
        due_date: new Date(Date.now() + 86400000).toISOString()
      });
    }

    this.save();
    return this.getCycleModels();
  }

  completeFourStepStage(targetStage) {
    const state = this.state.cycle_models_state.sessao_4_etapas;
    if (targetStage >= 4) {
      state.current_stage = 1;
      state.current_block_index = (state.current_block_index + 1) % CYCLE_MODELS.sessao_4_etapas.blocks.length;
      state.total_completed_sessions = (state.total_completed_sessions || 0) + 1;
      this.state.user.total_xp += 50;
    } else {
      state.current_stage = targetStage + 1;
      this.state.user.total_xp += 10;
    }
    this.save();
    return this.getCycleModels();
  }

  // Discursivas & Padrão Ouro (BACEN 2027)
  getRedacaoInfo() {
    const career = CAREERS_CATALOG[BACEN_CAREER_ID];
    return {
      career_id: BACEN_CAREER_ID,
      career_name: career.name,
      banca: career.banca,
      redacao: career.redacao_info
    };
  }

  getGoldStandardEssays(_careerId = null, themeId = null) {
    if (!this.state.gold_standard_essays) {
      this.state.gold_standard_essays = JSON.parse(JSON.stringify(DEFAULT_GOLD_STANDARD_ESSAYS));
      this.save();
    }

    let list = this.state.gold_standard_essays;
    if (themeId) {
      list = list.filter(e => e.theme_id === themeId);
    }
    return list;
  }

  getGoldStandardEssayById(id) {
    return this.getGoldStandardEssays().find(e => e.id === id) || null;
  }

  getGoldStandardByThemeOrTitle(themeTitle) {
    const list = this.getGoldStandardEssays();
    if (!themeTitle) return list[0] || null;
    const tLower = themeTitle.toLowerCase();

    const found = list.find(e =>
      e.title.toLowerCase().includes(tLower) ||
      tLower.includes(e.title.toLowerCase().slice(0, 18)) ||
      (e.area && tLower.includes(e.area.toLowerCase()))
    );
    return found || list[0] || null;
  }

  addGoldStandardEssay(essayData) {
    if (!this.state.gold_standard_essays) {
      this.state.gold_standard_essays = JSON.parse(JSON.stringify(DEFAULT_GOLD_STANDARD_ESSAYS));
    }
    const newId = `gold_custom_${Date.now()}`;
    const newEssay = {
      id: newId,
      career_id: BACEN_CAREER_ID,
      theme_id: essayData.theme_id || null,
      title: essayData.title || 'Estudo de Caso Modelo BACEN',
      area: essayData.area || 'B6 · Machine Learning, Ciência de Dados & IA',
      banca: 'FGV',
      score: essayData.score || '20/20 · 100/100 (Padrão FGV)',
      author_type: essayData.author_type || 'Espelho Próprio · BACEN Perfil 3',
      essay_text: essayData.essay_text || '',
      structure_breakdown: essayData.structure_breakdown || [
        { paragraph: 1, type: 'Introdução / Tese', text: (essayData.essay_text || '').slice(0, 160), explanation: 'Item (a): resposta objetiva com definição técnica.' },
        { paragraph: 2, type: 'Desenvolvimento 1', text: (essayData.essay_text || '').slice(160, 400), explanation: 'Item (b): justificativa metodológica/arquitetural.' },
        { paragraph: 3, type: 'Conclusão / Remédio', text: (essayData.essay_text || '').slice(400), explanation: 'Itens (c)/(d): governança, LGPD e aplicação prática.' }
      ],
      legal_citations: essayData.legal_citations || [],
      gold_tips: essayData.gold_tips || ['Responda com rótulos (a), (b), (c), (d)', 'Use vocabulário técnico exato em até 30 linhas'],
      created_at: new Date().toISOString()
    };

    this.state.gold_standard_essays.push(newEssay);
    this.save();
    return newEssay;
  }
}

export const db = new LocalV2Database();

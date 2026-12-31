# **Plano Mestre de Estudos — BACEN 2027 (Perfil 3: Inteligência de Dados / RJ)**

# **1\. Raio-X do Concurso (Edital nº 01/2026)**

* **Cargo:** Auditor do Banco Central — Perfil 3 (Inteligência de Dados)  
* **Lotação alvo:** Rio de Janeiro (5 vagas imediatas, sendo 3 de ampla concorrência; 75 provas discursivas corrigidas para o RJ)  
* **Banca:** FGV (múltipla escolha A–E, sem anulação de acertos por erro)  
* **Remuneração inicial:** R\$ 20.000,00 \+ auxílio-alimentação (R\$ 1.192,00) e benefícios  
* **Inscrições:** 04/01/2027 a 04/02/2027 no portal da FGV (taxa de R\$ 100,00; pagamento de GRU até 05/02/2027; isenção de 04/01 a 06/01/2027)  
* **Data da Prova:** 11/04/2027 (domingo), dividida em dois turnos:  
  * **Manhã (08h às 13h):** Prova Objetiva — 90 questões (90 pontos). Pontuação mínima eliminatória: 15/30 em Conhecimentos Gerais e 30/60 em Conhecimentos Específicos.  
  * **Tarde (16h às 20h):** Prova Discursiva — 2 questões de Conhecimentos Específicos (até 30 linhas cada, totalizando 40 pontos \= 30,8% da nota das provas).  
* **Demais etapas:** Avaliação de Títulos (até 10 pontos), Sindicância de Vida Pregressa e Programa de Capacitação (Procap, 92h).  
* **Meta estratégica:** Classificar entre os 75 melhores da prova objetiva (foco central nos 100 pontos somados de Conhecimentos Específicos entre objetiva e discursiva) e atingir desempenho de elite na prova discursiva.

## **Distribuição de Questões e Pareto 80/20**

| Bloco | Disciplina | Questões | Peso Real |
| :---- | :---- | :---- | :---- |
| Específico (B1 — Núcleo Duro) | Fundamentos, Arquitetura, Modelagem e Bancos de Dados | 10 | Altíssimo \+ Discursiva |
| Específico (B4 — Núcleo Duro) | Probabilidade, Estatística, Econometria e Inferência | 10 | Altíssimo \+ Discursiva |
| Específico (B3 — Núcleo Duro) | Engenharia, Integração e Processamento de Dados | 8 | Alto \+ Discursiva |
| Específico (B6 — Núcleo Duro) | Aprendizado de Máquina, Ciência de Dados e IA | 8 | Alto \+ Discursiva |
| Específico (B2 — Apoio) | Programação e Eng. de Software Aplicada a Dados (Python/R) | 6 | Médio-Alto (poda em R) |
| Específico (B5 — Apoio) | Análise, BI e Visualização de Dados | 6 | Médio |
| Específico (B7 — Apoio) | Qualidade, Governança, LGPD, Segurança, Ética e IA Responsável | 6 | Médio \+ Discursiva |
| Específico (B8 — Apoio) | Inteligência de Decisão, Setor Público e Contexto Institucional | 6 | Médio |
| Geral (Eliminatório) | Língua Portuguesa (FGV) | 10 | Crítico |
| Geral | Língua Inglesa | 8 | Alto (ótimo custo-benefício) |
| Geral | Raciocínio Lógico-Matemático | 6 | Médio |
| Geral | Legislação e Ética | 6 | Médio (estudo rápido) |

# **2\. Diagnóstico Inicial e Realinhamento de Esforço**

| Área | Nível Atual | Peso na Prova | Estratégia Cirúrgica |
| :---- | :---- | :---- | :---- |
| Estatística & Econometria (B4) | Zero | 10 questões \+ Discursiva | Prioridade nº 1 absoluta. Entra 3x/semana no melhor horário (05:00–06:30) construindo a escada do zero, sem pular degrau. |
| Machine Learning & IA (B6) | Pouco | 8 questões \+ Discursiva | Prioridade nº 2\. Foco em conceito, algoritmos, métricas, data leakage, LLMs/RAG e MLOps, usando Python como atalho. |
| SQL & Bancos de Dados (B1) | Básico | 10 questões \+ Discursiva | Maior ROI rápido. Sair do básico para nível FGV (Window Functions, CTEs, Modelagem Dimensional, Lakehouse) nas primeiras semanas. |
| Python & Eng. de Software (B2) | Ok | 6 questões | Poda de teoria básica. Estudo reverso direto por questões FGV \+ foco em Pandas/Sklearn, Git, Docker e K8s. Poda cirúrgica em R (apenas leitura de pipes/dplyr). |
| Inglês (Gerais) | Básico (desenrola) | 8 questões | Manutenção barata. Zero gramática: 1 a 2 textos de provas FGV por semana \+ vocabulário técnico no deslocamento para mirar 6–7/8. |

## **Regras de Uso do Curso Pós-Edital (Gran — início em 06/01/2027)**

* **Estatística (B4) e ML (B6):** Priorizar PDFs completos do Gran. Utilizar videoaulas estritamente em caso de bloqueio pontual em Probabilidade ou Inferência.  
* **Python (B2):** Dispensar a teoria elementar. Ir diretamente para os exercícios ao final do PDF e consultar a teoria apenas nos pontos de erro.  
* **SQL (B1):** Revisão célere de SELECT, WHERE e GROUP BY. Dedicar carga intensiva aos temas avançados: JOINs, Subqueries, CTEs (`WITH`) e Window Functions (`OVER`, `PARTITION BY`, `RANK`, `LAG`).

# **3\. Escada Obrigatória de Estatística e Econometria do Zero (B4)**

Estrutura de evolução sequencial para mitigar riscos de bloqueio conceitual nas etapas de Inferência e Econometria:

1. **Sprint 1 (06/01 a 19/01):** Estatística Descritiva (média, mediana, variância, desvio-padrão, quartis/boxplot, correlação) \-\> Probabilidade básica e Condicional (Teorema de Bayes) \-\> Variáveis Aleatórias e Distribuições (Binomial, Poisson, Normal).  
2. **Sprint 2 (20/01 a 02/02):** Amostragem e Teorema Central do Limite \-\> Intervalo de Confiança e Testes de Hipóteses (p-valor, erro Tipo I/II, testes t, z, qui-quadrado, ANOVA) \-\> Regressão Linear Simples e Múltipla (MQO, R², pressupostos, multicolinearidade, heterocedasticidade).  
3. **Sprint 3 (03/02 a 16/02):** Regressão Logística \-\> Séries Temporais (estacionariedade, ACF/PACF, ARIMA) \-\> Inferência Causal (DiD, PSM, RDD) e Sobrevivência (Kaplan-Meier/Cox) — foco conceitual e interpretação prática de outputs estatísticos.

# **4\. Rotina em Dois Modos (Domingo a Domingo)**

Diretrizes de sustentabilidade: início em 06/01/2027, saída de casa às 07:00, janela fixa às 20:50 para buscar a esposa, descanso mínimo preservado de 6 horas/noite, academia suspensa e retorno planejado do Jiu-Jitsu em fevereiro (terças e quintas).

## **Modo 1 — Janeiro (06/01 a 31/01 · Sem Jiu-Jitsu)**

* **Segunda a Sexta-feira (4h30 líquidas/dia):**  
  * 05:00 – 06:30 (1h30): Núcleo Duro (Estatística / Bancos de Dados / ML e IA)  
  * 18:00 – 20:00 (2h00): Conhecimentos Específicos  
  * 20:00 – 21:30: Intervalo livre (buscar esposa às 20:50 \+ jantar)  
  * 21:30 – 22:30 (1h00): Conhecimentos Gerais FGV (Português / Inglês / RLM / Legislação e Ética)  
* **Sábado (Avanço Teórico \+ Prática):**  
  * 08:00 – 12:00: Núcleo Duro (PDFs Gran \+ Resolução de Questões)  
  * 14:00 – 17:30: Específicos de Apoio \+ Português FGV  
* **Domingo (Simulação \+ Ajuste de Rota):**  
  * 08:00 – 12:00: Simulado ou Bateria FGV  
  * 14:00 – 17:30: Treino de Discursiva (a partir da Sprint 3\) \+ Revisão do Caderno de Erros

## **Modo 2 — Fevereiro a Abril (Retorno do Jiu-Jitsu ter/qui \+ Possível Contratação)**

* Manter o bloco da manhã (05:00 – 06:30) em todos os dias úteis focado estritamente no Núcleo Duro.  
* **Segunda, Quarta e Sexta:** Executar a rotina noturna padrão, respeitando a pausa pontual das 20:50.  
* **Terça e Quinta (Jiu-Jitsu 20:00 – 21:30):** Cumprir o bloco matinal normalmente; participar do treino à noite mantendo o horário regular de sono e compensar volume de estudo nos fins de semana.  
* **Deslocamento diário (metrô):** Uso focado em revisões ativas no Anki, leitura contextual de Inglês técnico, dispositivos da LGPD/Ética e análise dos erros do dia anterior.

# **5\. Mapa das 7 Sprints (06/01/2027 a 11/04/2027)**

| Sprint | Período | Fase / Ritmo | Foco Técnico (Gran PDFs \+ Questões FGV) | Entregável Obrigatório (Definition of Done) |
| :---- | :---- | :---- | :---- | :---- |
| Sprint 1 | 06/01 – 19/01 (2 sem.) | Base Cirúrgica I (Modo Janeiro) | B1: Modelagem ER/Dimensional, SQL até JOIN/Subquery. B4: Descritiva, Probabilidade, Bayes, Distribuições. B6: Supervisionado/Não-superv., pré-processamento, métricas. Gerais: Português FGV \+ Lei 8.112 e Ética. | Resolver cvm2024\_p7\_tarde.pdf como diagnóstico inicial \+ abrir Caderno de Erros FGV. |
| Sprint 2 | 20/01 – 02/02 (2 sem.) | Base Cirúrgica II (Modo Janeiro) | B1: DW, Data Lake, Lakehouse, Data Mesh, NoSQL, ACID, CTE e Window Functions. B3: ETL/ELT, Airflow, Kafka, Spark, Parquet. B4: Testes de hipóteses, p-valor, IC, Regressão Linear/Logística. B6: Random Forest, XGBoost/LightGBM, k-means, DBSCAN, PCA, Regularização, Data Leakage. Gerais: Leis 8.429 e 12.846. | Fechar 100% da Legislação/Ética \+ pagar GRU da inscrição (prazo 05/02). |
| Sprint 3 | 03/02 – 16/02 (2 sem.) | Diferenciais do Bacen (Volta Jiu-Jitsu) | B4: Séries Temporais (ARIMA/estacionariedade), Painel, Sobrevivência (Kaplan-Meier/Cox), Inferência Causal (DiD/PSM/RDD), Valores Extremos (GEV/Pareto). B6: Deep Learning, Transformers, LLMs, RAG, Agentes, MLOps/MLflow/Drift/SHAP. B5: Power BI, DAX, Storytelling. B7: DAMA-DMBOK, LGPD, Segurança/ISO 27001, IA Responsável. | 2 Discursivas manuscritas (30 linhas, caneta, 1h30) nos moldes TJ-RJ 2026 CD (ML desbalanceado \+ SHAP \+ LGPD) e TJ-RJ 2026 IA (RAG \+ Cloud). |
| Sprint 4 | 17/02 – 02/03 (2 sem.) | Fechamento do Edital (Ritmo c/ Jiu-Jitsu) | B2: Python/Pandas/Sklearn, Git/Docker/K8s \+ poda cirúrgica em R (leitura de pipes/dplyr). B3: Observabilidade, DataOps, Cloud/Serverless. B8: Pesquisa Operacional, Multicritério, Políticas Públicas, Gestão de Projetos/Processos. Gerais: RLM \+ Inglês técnico. | Resolver na íntegra tjrj2026\_cd.pdf e tjrj2026\_ia.pdf \+ 2 Discursivas manuscritas (Lakehouse/Data Mesh e Inferência Causal). |
| Sprint 5 | 03/03 – 16/03 (2 sem.) | Bateria FGV \+ Discursiva (Ritmo c/ Jiu-Jitsu) | 70% prática FGV \+ 30% revisão cirúrgica dos tópicos abaixo de 70% de acerto no Caderno de Erros. Reforço pesado em Português FGV (20 q/sem). | Resolver na íntegra mpees2026\_cd.pdf e algo2026\_cd.pdf \+ 2 Discursivas manuscritas (Modelagem/SQL e estudo de caso SFN/Pix). |
| Sprint 6 | 17/03 – 30/03 (2 sem.) | Simulação Real de Guerra (Ritmo c/ Jiu-Jitsu) | Ataque exclusivo aos gargalos do Caderno de Erros \+ revisão de Inglês/RLM \+ epe2024\_cd.pdf. | 2 Simulados Completos (9h no domingo): 5h manhã (90 q) \+ 4h tarde (2 discursivas de 30 linhas). |
| Sprint 7 | 31/03 – 10/04 (10 dias) | Reta Final & Polimento (Zero matéria nova) | Revisão de alta precisão: fórmulas estatísticas/métricas, SQL/DAX, artigos-chave (8.112/8.429/12.846/LGPD), DAMA, parâmetros RAG/ML. 09/04 e 10/04: descanso ativo, flashcards leves e logística. | 1 Simulado Final (técnica de 2 passagens na objetiva) \-\> 11/04: Dia D. |

# **6\. Grade Semanal Calibrada — Sprint 1 (06/01 a 19/01)**

| Dia | Manhã (05:00–06:30 · 1h30) | Noite 1 (18:00–20:00 · 2h00) | Noite 2 (21:30–22:30 · 1h00) |
| :---- | :---- | :---- | :---- |
| Segunda | B4 — Estatística (do zero) | B6 — Machine Learning (conceitos, treino/teste, pré-proc.) | Português FGV (teoria curta \+ questões) |
| Terça | B1 — SQL & Modelagem (ER/Dimensional \+ JOINs) | B3 — Eng. de Dados (ETL/ELT, arquiteturas) | Legislação e Ética (Lei 8.112 \+ Ética) |
| Quarta | B4 — Estatística (do zero) | B6 — Machine Learning (métricas, overfitting, validação) | Português FGV (questões comentadas) |
| Quinta | B1 — SQL & Arquitetura (Subqueries, DW, Data Lake) | B2 — Python/Pandas (só questões FGV \+ lacunas) | Inglês FGV (1 texto \+ 4–5 questões) |
| Sexta | B4 — Estatística (revisão \+ bateria FGV da semana) | B7 — Governança / LGPD (ou reforço B1/B6) | RLM FGV (questões) |
| Sábado | 08:00–12:00: Avanço Núcleo Duro (2h Estatística \+ 2h SQL/ML) | 14:00–17:30: Específicos de Apoio \+ Português FGV | Livre |
| Domingo | 08:00–12:00: Prova Diagnóstica / Bateria FGV (cvm2024\_p7\_tarde.pdf) | 14:00–17:30: Correção cirúrgica \+ Caderno de Erros | Organizar semana |

# **7\. Checklist Administrativo Imediato**

- [ ] 04/01/2027: Abrir inscrição no site da FGV (verificar possibilidade de isenção entre 04 e 06/01).  
- [ ] 06/01/2027: Adquirir curso pós-edital do Gran (Análise/Inteligência de Dados) e iniciar Sprint 1\.  
- [ ] Até 04/02/2027: Conferir homologação da inscrição.  
- [ ] Até 05/02/2027: Efetuar pagamento da GRU referente à taxa de inscrição (R\$ 100,00).

# **8\. Diário de Bordo e Atualizações das Sprints**

Espaço operacional destinado ao registro contínuo dos fechamentos de sprint, métricas de taxa de acerto por simulado da pasta `provas_fgv`, volumetria do Caderno de Erros e calibrações estratégicas.

* **30/12/2026:** Plano Mestre criado e consolidado com base no Edital nº 01/2026, no dossiê técnico da área e no diagnóstico preliminar do candidato.  
* **Sprint 1:** Date — Status: Planejada.  
* **Sprint 2:** Date — Status: Planejada.  
* **Sprint 3:** Date — Status: Planejada.  
* **Sprint 4:** Date — Status: Planejada.  
* **Sprint 5:** Date — Status: Planejada.  
* **Sprint 6:** Date — Status: Planejada.  
* **Sprint 7:** Date — Status: Planejada.  
* **Arquivo de Acompanhamento / Registro:** File


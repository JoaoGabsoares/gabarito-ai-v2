import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const DB_FILE = path.join(DATA_DIR, 'v2_store.json');

// Catálogo Oficial e Completo de Concursos
export const CAREERS_CATALOG = {
  atrfb: {
    id: 'atrfb',
    name: '🏛️ Receita Federal do Brasil (ATRFB)',
    shortName: 'Receita Federal',
    role: 'Analista-Tributário da Receita Federal',
    banca: 'FGV',
    totalQuestions: 140,
    subjects: [
      // Wave 1 — Alta Prioridade (Peso Estratégico)
      { id: 'sub_trib', name: 'Direito Tributário', weight: '16 questões • Peso 2.5 • FGV', color: '#3b82f6', wave: 1 },
      { id: 'sub_prev', name: 'Direito Previdenciário', weight: '16 questões • Peso 2.5 • FGV', color: '#6366f1', wave: 1 },
      { id: 'sub_port', name: 'Língua Portuguesa', weight: '15 questões • FGV', color: '#2563eb', wave: 1 },
      { id: 'sub_dados', name: 'Fluência em Dados / SQL', weight: '15 questões • FGV', color: '#06b6d4', wave: 1 },
      { id: 'sub_const', name: 'Direito Constitucional', weight: '14 questões • FGV', color: '#10b981', wave: 1 },
      { id: 'sub_leg_trib', name: 'Legislação Tributária Federal', weight: '14 questões • FGV', color: '#8b5cf6', wave: 1 },
      { id: 'sub_adu', name: 'Legislação Aduaneira', weight: '14 questões • Peso 3.0 • FGV', color: '#f59e0b', wave: 1 },

      // Wave 2 — Base & Apoio
      { id: 'sub_adm', name: 'Direito Administrativo', weight: '12 questões • FGV', color: '#0284c7', wave: 2 },
      { id: 'sub_cont', name: 'Contabilidade Geral', weight: '10 questões • FGV', color: '#7c3aed', wave: 2 },
      { id: 'sub_rlm', name: 'Raciocínio Lógico-Matemático', weight: '10 questões • FGV', color: '#d97706', wave: 2 },
      { id: 'sub_estat', name: 'Estatística Básica & Inferencial', weight: '10 questões • FGV', color: '#059669', wave: 2 },
      { id: 'sub_pub', name: 'Administração Geral e Pública', weight: '10 questões • FGV', color: '#4f46e5', wave: 2 },
      { id: 'sub_ing', name: 'Língua Inglesa', weight: '10 questões • FGV', color: '#64748b', wave: 2 }
    ],
    redacao_info: {
      title: '✍️ Prova Discursiva FGV (Estudo de Caso Tributário/Aduaneiro)',
      description: '1 questão prática ou estudo de caso de Direito Tributário / Legislação Aduaneira (até 30 linhas).',
      banca: 'FGV',
      themes: [
        {
          id: 'red_atrfb_1',
          title: 'Suspensão da Exigibilidade do Crédito Tributário e Efeitos da Moratória (Art. 151 CTN)',
          area: 'Direito Tributário',
          expectedKeypoints: ['Art. 151 do CTN (rol taxativo)', 'Depósito do montante integral e em dinheiro (Súmula 112 STJ)', 'Efeitos sobre certidões fiscais (CPD-EN art. 206 CTN)']
        },
        {
          id: 'red_atrfb_2',
          title: 'Regimes Aduaneiros Especiais: Admissão Temporária vs Drawback no Comércio Exterior',
          area: 'Legislação Aduaneira',
          expectedKeypoints: ['Finalidade econômica do Drawback (suspensão, isenção, restituição)', 'Admissão Temporária com suspensão total e proporcional', 'Competência da Receita Federal e infrações aduaneiras']
        },
        {
          id: 'red_atrfb_3',
          title: 'Imunidade Tributária Recíproca das Empresas Estatais Prestadoras de Serviços Públicos',
          area: 'Direito Tributário & Constitucional',
          expectedKeypoints: ['Art. 150, VI, "a" da CF/88', 'Distinção entre estatais prestadoras de serviço público em regime não concorrencial vs exploradoras de atividade econômica (STF)']
        },
        {
          id: 'red_atrfb_4',
          title: 'Planejamento Tributário Lícito (Elisão) vs Evasão Fiscal e Norma Antielisiva (Art. 116 CTN)',
          area: 'Direito Tributário',
          expectedKeypoints: ['Elisão fiscal antes do fato gerador', 'Simulação e abuso de forma jurídica', 'Parágrafo único do art. 116 do CTN e jurisprudência do CARF/STF']
        }
      ]
    }
  },
  marinha_rm2: {
    id: 'marinha_rm2',
    name: '⚓ Marinha do Brasil (Praças RM2 / SMV)',
    shortName: 'Marinha RM2',
    role: 'Cabo / Terceiro-Sargento Temporário',
    banca: 'DEnsM',
    totalQuestions: 50,
    subjects: [
      { id: 'rm2_port', name: 'Língua Portuguesa (Gramática Celso Cunha)', weight: '25 questões (50% da prova)', color: '#2563eb', wave: 1 },
      { id: 'rm2_estatuto', name: 'Estatuto dos Militares (Lei 6.880/80)', weight: 'Hierarquia, Ética, Direitos e Prerrogativas', color: '#f59e0b', wave: 1 },
      { id: 'rm2_rdm', name: 'Regulamento Disciplinar da Marinha (RDM)', weight: 'Decreto 88.545/83 • Faltas e Penas', color: '#ef4444', wave: 1 },
      { id: 'rm2_lsm', name: 'Lei do Serviço Militar & Organização Naval', weight: 'Lei 4.375/64, Comando da Marinha e DNs', color: '#6366f1', wave: 1 },
      { id: 'rm2_lesta', name: 'LESTA & RLESTA (Segurança da Navegação)', weight: 'Lei 9.537/97 e Autoridade Marítima', color: '#10b981', wave: 1 },
      { id: 'rm2_trad', name: 'Tradições Navais & Cerimonial de Bordo', weight: 'Cerimonial à Bandeira e Honras', color: '#06b6d4', wave: 1 },
      { id: 'rm2_vocab', name: 'Vocabulário Náutico & Organização de Bordo', weight: 'Terminologia de Marinharia', color: '#7c3aed', wave: 2 },
      { id: 'rm2_hist1', name: 'História Naval I — Batalha do Riachuelo (1865)', weight: 'Guerra da Tríplice Aliança', color: '#0284c7', wave: 2 },
      { id: 'rm2_hist2', name: 'História Naval II — Tamandaré e Barroso', weight: 'Vultos Históricos e Guerras Mundiais', color: '#d97706', wave: 2 },
      { id: 'rm2_lid', name: 'Doutrina de Liderança na Marinha', weight: 'Chefia, Estilos e Fatores Morais', color: '#059669', wave: 2 }
    ],
    redacao_info: {
      title: '✍️ Redação Dissertativa-Argumentativa DEnsM',
      description: 'Texto dissertativo-argumentativo em prosa sobre Poder Marítimo, Soberania e Defesa Nacional (20 a 30 linhas).',
      banca: 'DEnsM',
      themes: [
        {
          id: 'red_rm2_1',
          title: 'A Amazônia Azul e o Papel Estratégico da Marinha na Defesa e Soberania Nacional',
          area: 'Formação Militar-Naval',
          expectedKeypoints: ['Conceito de Amazônia Azul (4,5 milhões de km²)', 'Proteção das riquezas do pré-sal e biodiversidade', 'Defesa das linhas de comércio marítimo']
        },
        {
          id: 'red_rm2_2',
          title: 'Hierarquia, Disciplina e Ética Militar como Pilares da Eficiência nas Forças Armadas',
          area: 'Legislação Militar (Lei 6.880/80)',
          expectedKeypoints: ['Definição de hierarquia e disciplina no art. 14 da Lei 6.880/80', 'Compromisso com a honra militar e dever funcional', 'Coesão da tripulação em situações operacionais']
        },
        {
          id: 'red_rm2_3',
          title: 'O Legado de Heroísmo da Batalha do Riachuelo e os Ensinamentos de Tamandaré e Barroso',
          area: 'História Naval Brasileira',
          expectedKeypoints: ['Epopeia de 11 de junho de 1865', 'Comando de Almirante Barroso e sinal tático histórico', 'Marquês de Tamandaré como patrono da Marinha']
        }
      ]
    }
  },
  ses_rj: {
    id: 'ses_rj',
    name: '🏥 SES-RJ / Saúde Pública',
    shortName: 'SES-RJ Saúde',
    role: 'Técnico de Enfermagem & Assist. Administrativo',
    banca: 'IBDO',
    totalQuestions: 70,
    subjects: [
      { id: 'ses_sus', name: 'Legislação do SUS (Leis 8.080/90 e 8.142/90)', weight: '15 questões • IBDO', color: '#10b981', wave: 1 },
      { id: 'ses_port', name: 'Língua Portuguesa Normativa', weight: '15 questões • IBDO', color: '#2563eb', wave: 1 },
      { id: 'ses_pnab', name: 'Atenção Básica e Humanização (PNAB)', weight: 'Políticas Públicas de Saúde', color: '#f59e0b', wave: 1 },
      { id: 'ses_info', name: 'Noções de Informática em Saúde', weight: '10 questões • IBDO', color: '#06b6d4', wave: 1 },
      { id: 'ses_estat', name: 'Estatuto dos Servidores Civis RJ (Dec.-Lei 220/75)', weight: 'Legislação Estadual RJ', color: '#6366f1', wave: 2 },
      { id: 'ses_espec', name: 'Conhecimentos Específicos de Enfermagem / Gestão', weight: '20 questões • IBDO', color: '#7c3aed', wave: 2 }
    ],
    redacao_info: {
      title: '✍️ Redação & Estudo de Caso de Saúde Pública IBDO',
      description: 'Estudo de caso ou dissertação técnica sobre os princípios e diretrizes do Sistema Único de Saúde.',
      banca: 'IBDO',
      themes: [
        {
          id: 'red_ses_1',
          title: 'Descentralização e Participação Comunitária na Gestão do SUS (Lei 8.142/90)',
          area: 'Legislação do SUS',
          expectedKeypoints: ['Conferências e Conselhos de Saúde', 'Paridade representativa (50% usuários)', 'Repasse fundo a fundo']
        },
        {
          id: 'red_ses_2',
          title: 'Humanização do Atendimento e Protocolo de Classificação de Risco no SUS',
          area: 'Saúde Pública & Enfermagem',
          expectedKeypoints: ['Política Nacional de Humanização (HumanizaSUS)', 'Classificação Manchester por gravidade clínica', 'Garantia de acolhimento e equidade']
        }
      ]
    }
  },
  tribunais: {
    id: 'tribunais',
    name: '⚖️ Carreiras Administrativas & Tribunais',
    shortName: 'Tribunais Federais',
    role: 'Técnico / Analista Judiciário',
    banca: 'FGV / FCC',
    totalQuestions: 120,
    subjects: [
      { id: 'trib_adm', name: 'Direito Administrativo & Licitações (Lei 14.133/21)', weight: 'Atos, Contratos e Agentes', color: '#2563eb', wave: 1 },
      { id: 'trib_const', name: 'Direito Constitucional', weight: 'Poder Judiciário e Funções Essenciais', color: '#10b981', wave: 1 },
      { id: 'trib_proc', name: 'Processo Civil & Processo Penal', weight: 'Atos Processuais e Recursos', color: '#7c3aed', wave: 1 },
      { id: 'trib_port', name: 'Língua Portuguesa & Redação Oficial', weight: 'Sintaxe e Manual de Redação PR', color: '#6366f1', wave: 1 },
      { id: 'trib_rlm', name: 'Raciocínio Lógico-Matemático', weight: 'Lógica Proposicional e Argumentação', color: '#d97706', wave: 2 },
      { id: 'trib_pub', name: 'Administração Geral e Pública', weight: 'Gestão de Processos, LAI e LGPD', color: '#f59e0b', wave: 2 }
    ],
    redacao_info: {
      title: '✍️ Redação & Estudo de Caso Judiciário FGV/FCC',
      description: 'Elaboração de parecer, estudo de caso ou dissertação técnica sobre atos do Poder Público.',
      banca: 'FGV / FCC',
      themes: [
        {
          id: 'red_trib_1',
          title: 'Controle Judicial dos Atos Administrativos e os Limites do Mérito Administrativo',
          area: 'Direito Administrativo',
          expectedKeypoints: ['Legalidade e moralidade administrativa', 'Sindicabilidade judicial e teoria dos motivos determinantes', 'Incolumidade do mérito (conveniência e oportunidade)']
        },
        {
          id: 'red_trib_2',
          title: 'Contratação Direta: Inexigibilidade vs Dispensa de Licitação na Lei 14.133/2021',
          area: 'Direito Administrativo & Licitações',
          expectedKeypoints: ['Art. 74 (inviabilidade de competição - inexigibilidade)', 'Art. 75 (dispensa em razão do valor ou situação excepcional)', 'Procedimento de formalização']
        }
      ]
    }
  }
};

export const DEFAULT_GOLD_STANDARD_ESSAYS = [
  {
    id: 'gold_atrfb_1',
    career_id: 'atrfb',
    theme_id: 'red_atrfb_1',
    title: 'Suspensão da Exigibilidade do Crédito Tributário e Efeitos da Moratória (Art. 151 CTN)',
    area: 'Direito Tributário',
    banca: 'FGV',
    score: '100/100 (Nota Máxima)',
    author_type: 'Espelho Oficial FGV / 1º Lugar Concurso ATRFB',
    essay_text: `A suspensão da exigibilidade do crédito tributário é instituto de direito material que impede temporariamente a prática de atos de cobrança e execução forçada por parte da Fazenda Pública, sem, contudo, extinguir o liame obrigacional tributário.

Nos termos do artigo 151 do Código Tributário Nacional (CTN), as hipóteses de suspensão constituem rol taxativo (numerus clausus), contemplando: a moratória (inciso I); o depósito do seu montante integral em dinheiro (inciso II), o qual, conforme a Súmula 112 do STJ, não admite substituição por fiança ou títulos; as reclamações e os recursos nos processos administrativos tributários (inciso III); a concessão de medida liminar em mandado de segurança (inciso IV); a concessão de medida liminar ou tutela antecipada em outras espécies de ação judicial (inciso V); e o parcelamento (inciso VI).

Quanto à moratória, trata-se de dilação legal do prazo para pagamento, concedida em caráter geral ou individual por lei da pessoa política competente (art. 152 do CTN). Se concedida em caráter individual mediante despacho da autoridade administrativa, não gera direito adquirido e pode ser revogada de ofício caso constatado dolo ou simulação do beneficiário.

Por fim, sob a perspectiva da regularidade fiscal do contribuinte, a suspensão da exigibilidade assegura o direito à expedição de Certidão Positiva com Efeitos de Negativa (CPD-EN), ex vi do artigo 206 do CTN, garantindo a continuidade das operações empresariais e a participação em certames licitatórios.`,
    structure_breakdown: [
      {
        paragraph: 1,
        type: 'Introdução / Tese',
        text: 'A suspensão da exigibilidade do crédito tributário é instituto de direito material que impede temporariamente a prática de atos de cobrança e execução forçada...',
        explanation: 'Apresenta a natureza jurídica precisa do instituto e delimita o efeito impeditivo de cobrança sem extinção do crédito.'
      },
      {
        paragraph: 2,
        type: 'Desenvolvimento 1',
        text: 'Nos termos do artigo 151 do Código Tributário Nacional (CTN), as hipóteses de suspensão constituem rol taxativo (numerus clausus)...',
        explanation: 'Enumera de forma exaustiva o rol taxativo com citação dos incisos I a VI e jurisprudência vinculante da Súmula 112 do STJ.'
      },
      {
        paragraph: 3,
        type: 'Desenvolvimento 2',
        text: 'Quanto à moratória, trata-se de dilação legal do prazo para pagamento, concedida em caráter geral ou individual...',
        explanation: 'Aprofunda o instituto específico da moratória (geral vs individual) e a ausência de direito adquirido no despacho concessivo.'
      },
      {
        paragraph: 4,
        type: 'Conclusão / Remédio',
        text: 'Por fim, sob a perspectiva da regularidade fiscal do contribuinte, a suspensão da exigibilidade assegura o direito à expedição de CPD-EN...',
        explanation: 'Conclusão prática com solução de conformidade tributária citando o art. 206 do CTN e certidões fiscais.'
      }
    ],
    legal_citations: ['CTN art. 151 (I a VI)', 'CTN art. 152', 'CTN art. 206 (CPD-EN)', 'Súmula 112 do STJ'],
    gold_tips: [
      'Iniciar definindo a natureza jurídica do instituto antes de citar incisos.',
      'Sempre explicitar que o rol do art. 151 do CTN é taxativo (numerus clausus).',
      'Citar a Súmula 112 do STJ para o depósito em dinheiro.',
      'Concluir com o efeito prático sobre as certidões fiscais (art. 206 CTN).'
    ]
  },
  {
    id: 'gold_atrfb_2',
    career_id: 'atrfb',
    theme_id: 'red_atrfb_2',
    title: 'Regimes Aduaneiros Especiais: Admissão Temporária vs Drawback no Comércio Exterior',
    area: 'Legislação Aduaneira',
    banca: 'FGV',
    score: '100/100 (Nota Máxima)',
    author_type: 'Espelho Oficial FGV / 1º Lugar Concurso ATRFB',
    essay_text: `Os regimes aduaneiros especiais constituem exceções à regra geral de tributação na importação, voltados ao fomento econômico e à inserção competitiva do Brasil no comércio internacional.

O regime de Admissão Temporária, regulamentado pelo Decreto nº 6.759/2009 (Regulamento Aduaneiro), permite a entrada no território aduaneiro de bens estrangeiros destinados a permanecer no país por prazo fixado e com finalidade específica, mediante suspensão total dos tributos incidentes (para utilização sem agregação de valor ou eventos culturais/científicos) ou com suspensão proporcional, nos casos de utilização econômica para prestação de serviços ou produção de bens, calculada à razão de 1% ao mês sobre os tributos originalmente devidos.

Por sua vez, o regime de Drawback, disciplinado pelo Decreto-Lei nº 37/1966 e pela Portaria SECEX nº 44/2020, visa ao incentivo direto às exportações nacionais. Opera em três modalidades fundamentais: suspensão (desoneração condicionada ao compromisso de exportação), isenção (aquisição de insumos para reposição de estoque já utilizado em mercadoria exportada) e restituição (devolução dos tributos recolhidos).

Conclui-se que, enquanto a Admissão Temporária foca na permanência transitória e posterior reexportação do próprio bem importado, o Drawback incide sobre insumos destinados à transformação, beneficiamento ou montagem para posterior exportação de produto manufaturado, sendo ambos fiscalizados pela Secretaria Especial da Receita Federal do Brasil.`,
    structure_breakdown: [
      {
        paragraph: 1,
        type: 'Introdução / Tese',
        text: 'Os regimes aduaneiros especiais constituem exceções à regra geral de tributação na importação...',
        explanation: 'Enquadra os regimes aduaneiros especiais como exceções de política tributária e fomento econômico.'
      },
      {
        paragraph: 2,
        type: 'Desenvolvimento 1',
        text: 'O regime de Admissão Temporária, regulamentado pelo Decreto nº 6.759/2009...',
        explanation: 'Disseca a Admissão Temporária (suspensão total vs proporcional a 1% ao mês) com fundamentação no RA.'
      },
      {
        paragraph: 3,
        type: 'Desenvolvimento 2',
        text: 'Por sua vez, o regime de Drawback, disciplinado pelo Decreto-Lei nº 37/1966...',
        explanation: 'Apresenta a tríplice modalidade do Drawback (suspensão, isenção e restituição).'
      },
      {
        paragraph: 4,
        type: 'Conclusão / Remédio',
        text: 'Conclui-se que, enquanto a Admissão Temporária foca na permanência transitória...',
        explanation: 'Sintetiza a distinção ontológica entre bem final x insumo e reafirma a competência da RFB.'
      }
    ],
    legal_citations: ['Decreto nº 6.759/2009 (Regulamento Aduaneiro arts. 353 a 378)', 'Decreto-Lei nº 37/1966 art. 78', 'Portaria SECEX nº 44/2020'],
    gold_tips: [
      'Mencione a alíquota de 1% ao mês na suspensão proporcional da Admissão Temporária.',
      'Diferencie com clareza o destino: o próprio bem reexportado vs insumo incorporado a produto exportado.',
      'Cite as 3 modalidades do Drawback: suspensão, isenção e restituição.'
    ]
  },
  {
    id: 'gold_atrfb_3',
    career_id: 'atrfb',
    theme_id: 'red_atrfb_3',
    title: 'Imunidade Tributária Recíproca das Empresas Estatais Prestadoras de Serviços Públicos',
    area: 'Direito Tributário & Constitucional',
    banca: 'FGV',
    score: '100/100 (Nota Máxima)',
    author_type: 'Espelho Oficial FGV / 1º Lugar Concurso ATRFB',
    essay_text: `A imunidade tributária recíproca, albergada no artigo 150, inciso VI, alínea "a" da Constituição Federal de 1988, veda expressamente à União, aos Estados, ao Distrito Federal e aos Municípios instituir impostos sobre o patrimônio, a renda ou os serviços uns dos outros, constituindo garantia pétrea do pacto federativo.

No que tange às empresas públicas e sociedades de economia mista, a jurisprudência consolidada do Supremo Tribunal Federal (STF) estabeleceu distinção basilar quanto à incidência subjetiva da referida exoneração constitucional. As empresas estatais delegatárias e prestadoras de serviços públicos essenciais em regime de exclusividade e não concorrencial (a exemplo da Empresa Brasileira de Correios e Telégrafos - ECT e da Infraero) fazem jus à extensão da imunidade recíproca, porquanto desempenham funções típicas de Estado sem finalidade primordial de distribuição de lucros.

Diversamente, as estatais que exercem atividade econômica de produção ou comercialização de bens em regime concorrencial (art. 173, § 1º, II e § 2º da CF/88), tais como a Petrobras e o Banco do Brasil, submetem-se ao regime jurídico próprio das empresas privadas, restando vedada a fruição de privilégios fiscais não extensíveis ao setor privado.

Dessarte, a extensão da imunidade recíproca às empresas estatais subordina-se à conjugação de três vetores estritos: a prestação de serviço público próprio do Estado, a ausência de concorrência com o mercado privado e a inocorrência de intuito especulativo de lucratividade.`,
    structure_breakdown: [
      { paragraph: 1, type: 'Introdução / Tese', text: 'A imunidade tributária recíproca, albergada no artigo 150, inciso VI, alínea "a" da CF/88...', explanation: 'Fundamenta a imunidade recíproca como garantia basilar do pacto federativo.' },
      { paragraph: 2, type: 'Desenvolvimento 1', text: 'No que tange às empresas públicas e sociedades de economia mista...', explanation: 'Analisa a jurisprudência do STF sobre estatais prestadoras de serviço em monopólio/não concorrencial.' },
      { paragraph: 3, type: 'Desenvolvimento 2', text: 'Diversamente, as estatais que exercem atividade econômica...', explanation: 'Contrapõe o art. 173, § 2º da CF/88 com a vedação de privilégios para estatais concorrenciais.' },
      { paragraph: 4, type: 'Conclusão / Remédio', text: 'Dessarte, a extensão da imunidade recíproca às empresas estatais subordina-se à conjugação de três vetores estritos...', explanation: 'Sistematiza os 3 critérios cumulativos exigidos pela corte suprema.' }
    ],
    legal_citations: ['CF/88 art. 150, VI, "a"', 'CF/88 art. 150, § 2º e § 3º', 'CF/88 art. 173, § 1º, II e § 2º', 'STF RE 601.392 / RE 627.051'],
    gold_tips: [
      'Cite expressamente o RE da ECT (Correios) e o precedente vinculante do STF.',
      'Contrapunha o regime do art. 175 (serviço público) com o art. 173 (atividade econômica em concorrência).',
      'Estruture a conclusão com os 3 requisitos objetivos do STF.'
    ]
  },
  {
    id: 'gold_dados_1',
    career_id: 'atrfb',
    theme_id: 'red_dados_1',
    title: 'Auditoria Contínua com SQL e Detecção de Inconsistências Fiscais em Documentos Eletrônicos (NF-e)',
    area: 'Fluência em Dados / TI',
    banca: 'FGV',
    score: '100/100 (Nota Máxima)',
    author_type: 'Espelho Oficial FGV / Especialista em Auditoria de Dados',
    essay_text: `Na moderna administração tributária, a auditoria digital contínua fundamenta-se no cruzamento automatizado de dados dos Documentos Fiscais Eletrônicos (DF-e) armazenados em bancos de dados relacionais e data lakes fiscais.

A identificação de fraudes, tais como empresas "noteiras", cancelamentos extemporâneos e subfaturamento em operações interestaduais com alíquotas diferenciadas de ICMS/IPI, exige consultas analíticas robustas em SQL. Através de cláusulas de agregação (\`GROUP BY\`, \`HAVING\`), junções internas e externas (\`JOIN\`) e funções analíticas de janela (\`OVER (PARTITION BY ... ORDER BY ...)\`), o auditor fiscal consegue rastrear discrepâncias volumétricas entre valores faturados e fluxos financeiros declarados no SPED.

Ademais, a aplicação combinada de algoritmos de detecção de anomalias (como a Lei de Benford e clustering por densidade em Python) permite priorizar alvos de fiscalização de maior risco e materialidade, reduzindo a subjetividade do lançamento de ofício.

Conclui-se que o domínio da linguagem SQL associado ao conhecimento normativo tributário potencializa a recuperação do crédito tributário e assegura a higidez do Sistema Público de Escrituração Digital (SPED).`,
    structure_breakdown: [
      { paragraph: 1, type: 'Introdução / Tese', text: 'Na moderna administração tributária, a auditoria digital contínua fundamenta-se no cruzamento automatizado...', explanation: 'Apresenta a transição da auditoria tradicional para a auditoria contínua orientada a dados.' },
      { paragraph: 2, type: 'Desenvolvimento 1', text: 'A identificação de fraudes, tais como empresas noteiras...', explanation: 'Detalha a aplicação prática de queries SQL complexas (Window functions, JOINs, agregadores).' },
      { paragraph: 3, type: 'Desenvolvimento 2', text: 'Ademais, a aplicação combinada de algoritmos de detecção de anomalias...', explanation: 'Integra métodos estatísticos avançados (Lei de Benford e ML) na priorização fiscal.' },
      { paragraph: 4, type: 'Conclusão / Remédio', text: 'Conclui-se que o domínio da linguagem SQL associado ao conhecimento normativo...', explanation: 'Fechamento vinculando TI ao cumprimento da missão institucional da Receita Federal.' }
    ],
    legal_citations: ['Ajuste SINIEF 07/2005 (NF-e)', 'Decreto nº 6.022/2007 (SPED)', 'CTN art. 195 (Deveres Instrumentais de Fiscalização)'],
    gold_tips: [
      'Mencione comandos reais de SQL (ex: Window Functions, GROUP BY, HAVING).',
      'Cite técnicas analíticas consolidadas em auditoria como a Lei de Benford.',
      'Conecte a tecnologia com a eficácia do lançamento tributário de ofício.'
    ]
  },
  {
    id: 'gold_marinha_1',
    career_id: 'marinha_rm2',
    theme_id: 'red_marinha_1',
    title: 'A Importância da Hierarquia e da Disciplina Militar no Cumprimento das Missões Navais',
    area: 'Formação Militar-Naval',
    banca: 'DEnsM',
    score: '100/100 (Nota Máxima)',
    author_type: 'Oficial da Reserva da Marinha / 1º Lugar Concurso SMV',
    essay_text: `A hierarquia e a disciplina militar constituem a base institucional indisponível e perene das Forças Armadas brasileiras, consagradas expressamente no artigo 142 da Constituição Federal de 1988 e no artigo 14 da Lei nº 6.880/1980 (Estatuto dos Militares).

A hierarquia militar consubstancia-se na ordenação da autoridade em níveis escalonados, por postos e graduações, culminando no Presidente da República como Comandante Supremo. Por sua vez, a disciplina militar traduz-se na rigorosa e voluntária observância e no acatamento integral das leis, dos regulamentos, das ordens e dos costumes que fundamentam a vida na caserna e a bordo dos navios da Marinha do Brasil.

No âmbito naval, a manutenção do estado de prontidão e a eficácia das operações em tempo de paz e de crise dependem diretamente do estrito cumprimento dos deveres previstos no Regulamento Disciplinar da Marinha (RDM - Decreto nº 88.545/1983). O espírito de corpo, a obediência às ordens superiores e o respeito aos pares e subordinados viabilizam a segurança das fainas marinheiras e o sucesso estratégico das missões.

Portanto, longe de representarem mera rigidez formal, a hierarquia e a disciplina asseguram a coesão, a honra e a capacidade operacional indispensáveis à defesa da soberania nacional nas Águas Jurisdicionais Brasileiras (Amazônia Azul).`,
    structure_breakdown: [
      { paragraph: 1, type: 'Introdução / Tese', text: 'A hierarquia e a disciplina militar constituem a base institucional indisponível...', explanation: 'Fundamenta os pilares militares na CF/88 e no Estatuto dos Militares (Lei 6.880/80).' },
      { paragraph: 2, type: 'Desenvolvimento 1', text: 'A hierarquia militar consubstancia-se na ordenação da autoridade...', explanation: 'Define os conceitos doutrinários de hierarquia (postos/graduações) e disciplina (acatamento).' },
      { paragraph: 3, type: 'Desenvolvimento 2', text: 'No âmbito naval, a manutenção do estado de prontidão...', explanation: 'Aplica a teoria à prática naval citando o RDM, fainas a bordo e prontidão.' },
      { paragraph: 4, type: 'Conclusão / Remédio', text: 'Portanto, longe de representarem mera rigidez formal...', explanation: 'Encerra destacando a defesa da Amazônia Azul e soberania nacional.' }
    ],
    legal_citations: ['CF/88 art. 142', 'Lei nº 6.880/1980 (Estatuto dos Militares arts. 14 a 17)', 'Decreto nº 88.545/1983 (RDM)'],
    gold_tips: [
      'Inicie citando o art. 142 da CF/88 e o art. 14 da Lei 6.880/80.',
      'Diferencie hierarquia (ordenação de postos) de disciplina (acatamento voluntário das ordens).',
      'Use termos náuticos e de tradição naval (fainas, prontidão, Amazônia Azul).'
    ]
  }
];

// Função de ordenação inteligente de disciplinas
export function sortCareerSubjects(subjects, orderingMode = 'strategic_weight') {
  if (orderingMode === 'interleaved') {
    // Intercalação de Estímulo Cognitivo (Densa / Cálculo ↔ Leve / Leitura)
    const heavyKeywords = ['tributário', 'dados', 'sql', 'aduaneira', 'contabilidade', 'lógico', 'estatística', 'cálculo', 'rdm', 'penal'];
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

  // Padrão: Ordenação Estratégica por Peso (Wave 1 primeiro, depois Wave 2)
  return [...subjects].sort((a, b) => {
    const waveA = a.wave || 1;
    const waveB = b.wave || 1;
    if (waveA !== waveB) return waveA - waveB;
    return 0;
  });
}

// Gerador de Blocos para o Modelo Meirelles baseado em Horas, Carreira e Ordenação
export function generateBlocksForCareer(careerId = 'atrfb', dailyHours = 3, orderingMode = 'strategic_weight') {
  const career = CAREERS_CATALOG[careerId] || CAREERS_CATALOG.atrfb;
  const hours = parseInt(dailyHours, 10) || 3;
  const totalMinutes = hours * 60;

  // Se for 3h (180 min): 2 blocos de 90 min (1h30 cada)
  // Se for 4h (240 min): 3 blocos de 80 min cada
  const blockMinutes = hours === 4 ? 80 : (hours === 3 ? 90 : Math.round(totalMinutes / 2));

  const sortedSubjects = sortCareerSubjects(career.subjects, orderingMode);

  return sortedSubjects.map((sub, idx) => ({
    id: `b_${career.id}_${idx + 1}`,
    subject: sub.name,
    duration_minutes: blockMinutes,
    focus: sub.weight,
    color: sub.color,
    wave: sub.wave || 1,
    theory_minutes: hours === 3 ? 55 : 50,
    questions_count: hours === 3 ? 15 : 20,
    review_minutes: hours === 3 ? 15 : 10
  }));
}

export const CYCLE_MODELS = {
  meirelles: {
    id: 'meirelles',
    name: '1. Clássico Proporcional por Blocos (Alexandre Meirelles)',
    shortName: 'Clássico Meirelles',
    badge: 'Mais Utilizado por Aprovados',
    description: 'Rotação contínua em blocos ponderados por peso e dificuldade. Sem travas a dias da semana.',
    bestFor: 'Qualquer fase de preparação',
    focus: 'Flexibilidade total e prática intercalada (interleaving)',
    blocks: generateBlocksForCareer('atrfb', 3)
  },
  ebbinghaus: {
    id: 'ebbinghaus',
    name: '2. Contínuo com Revisão Espaçada (D+1, D+7, D+30)',
    shortName: 'Curva de Ebbinghaus',
    badge: 'Retenção de Longo Prazo',
    description: 'Avança no conteúdo novo com disparos automáticos de revisões ativas de 24h, 7d e 30d.',
    bestFor: 'Matérias densas e decoreba de lei seca',
    focus: 'Interrupção sistemática da curva de esquecimento',
    blocks: generateBlocksForCareer('atrfb', 3).slice(0, 4)
  },
  diogo_moreira: {
    id: 'diogo_moreira',
    name: '3. Grupos de Revisão Cumulativa via Questões (Diogo Moreira)',
    shortName: 'Grupos Cumulativos (A/B/C/D)',
    badge: 'Cursos Longos em PDF',
    description: 'Aulas passadas são distribuídas em Grupos rotativos (A, B, C, D) para baterias de questões periódicas.',
    bestFor: 'Quem estuda por apostilas extensas em PDF',
    focus: 'Manter contato permanente com aulas antigas sem reestudar teoria',
    blocks: [
      { id: 'dm1', subject: 'Direito Tributário', duration_minutes: 60, focus: 'Avanço Teórico: Aula Atual', color: '#3b82f6', theory_minutes: 40, questions_count: 10, review_minutes: 10 },
      { id: 'dm2', subject: 'Grupo A (Revisão)', duration_minutes: 45, focus: 'Bateria Questões: Aulas 01 e 02', color: '#6366f1', theory_minutes: 0, questions_count: 20, review_minutes: 10 },
      { id: 'dm3', subject: 'Legislação Aduaneira', duration_minutes: 60, focus: 'Avanço Teórico: Aula Atual', color: '#f59e0b', theory_minutes: 40, questions_count: 10, review_minutes: 10 },
      { id: 'dm4', subject: 'Grupo B (Revisão)', duration_minutes: 45, focus: 'Bateria Questões: Aulas 03 e 04', color: '#8b5cf6', theory_minutes: 0, questions_count: 20, review_minutes: 10 }
    ]
  },
  sessao_4_etapas: {
    id: 'sessao_4_etapas',
    name: '4. Ciclo Fixo de 4 Etapas Diárias (Sessão Integrada)',
    shortName: 'Sessão 4 Etapas',
    badge: 'Máximo Rendimento Diário',
    description: '1. Aquecimento Flashcards (15m) → 2. Teoria Ativa PDF (50m) → 3. Prática Questões (40m) → 4. Metacognição (15m).',
    bestFor: 'Sessões diárias completas de 2h a 3h',
    focus: 'Recuperação ativa e aprendizado orientado ao erro',
    stages: [
      { stage: 1, name: 'Aquecimento Flashcards', duration: 15, desc: 'Revisão ativa rápida dos tópicos anteriores' },
      { stage: 2, name: 'Estudo Teórico Ativo', duration: 50, desc: 'Leitura focada de PDF com marcação óptica' },
      { stage: 3, name: 'Prática de Questões', duration: 40, desc: 'Resolução de questões com justificativa mental' },
      { stage: 4, name: 'Metacognição no Caderno', duration: 15, desc: 'Registro cirúrgico de pegadinhas' }
    ],
    blocks: generateBlocksForCareer('atrfb', 3).slice(0, 3).map(b => ({ ...b, duration_minutes: 120 }))
  },
  maturacao: {
    id: 'maturacao',
    name: '5. Maturação Progressiva (Pré-Edital ao Pós-Edital)',
    shortName: 'Maturação Progressiva',
    badge: 'Estratégia de Longo Prazo',
    description: 'Fase 1 (Tronco Básico) → Fase 2 (Inserção Progressiva) → Fase 3 (Pós-Edital: Rotação rápida).',
    bestFor: 'Planejamento de médio/longo prazo',
    focus: 'Evolução gradual da base teórica à reta final',
    currentPhase: 1,
    phases: [
      { phase: 1, name: 'Fase 1: Tronco Básico (Teoria Pesada)', active: true, subjects: ['Direito Tributário', 'Direito Constitucional', 'Língua Portuguesa', 'Contabilidade'] },
      { phase: 2, name: 'Fase 2: Inserção Progressiva', active: false, subjects: ['Legislação Aduaneira', 'Fluência em Dados', 'Direito Previdenciário'] },
      { phase: 3, name: 'Fase 3: Pós-Edital', active: false, subjects: ['Simulados Cronometrados', 'Lei Seca Intensa', 'Reta Final FGV'] }
    ],
    blocks: generateBlocksForCareer('atrfb', 3).slice(0, 3)
  }
};

const DEFAULT_STATE = {
  user: {
    name: 'Concurseiro',
    career_id: 'atrfb',
    target_exam: 'Analista Tributário da Receita Federal (ATRFB)',
    daily_goal_minutes: 180,
    daily_hours_preset: 3,
    target_exam_date: '2027-03-15',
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
  scheduled_reviews: [],
  materials: [],
  highlights: [],
  questions: [],
  answers: [],
  error_notebook: [],
  flashcards: [],
  study_logs: []
};

class LocalV2Database {
  constructor() {
    this.state = DEFAULT_STATE;
    this.load();
    this.seedDefaultsIfEmpty();
  }

  load() {
    try {
      if (fs.existsSync(DB_FILE)) {
        const raw = fs.readFileSync(DB_FILE, 'utf8');
        this.state = { ...DEFAULT_STATE, ...JSON.parse(raw) };
      } else {
        this.save();
      }
    } catch (e) {
      console.warn('[V2 Database] Inicializando estado padrão.');
      this.state = DEFAULT_STATE;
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
    // 1. Escanear exclusivamente arquivos PDF reais
    const pdfBaseDir = path.join(__dirname, '..', 'conteudo_pdfs_estudo');
    if (fs.existsSync(pdfBaseDir) && this.state.materials.length === 0) {
      const foundMaterials = [];
      let idCounter = 1;

      const scanDir = (currentPath, subjectName = 'Geral') => {
        const entries = fs.readdirSync(currentPath, { withFileTypes: true });
        for (const entry of entries) {
          const full = path.join(currentPath, entry.name);
          if (entry.isDirectory()) {
            scanDir(full, entry.name.replace(/_/g, ' ').toUpperCase());
          } else if (entry.isFile() && entry.name.endsWith('.pdf')) {
            const stats = fs.statSync(full);
            let displaySubject = subjectName;
            const lowerName = entry.name.toLowerCase();
            if (lowerName.includes('portugues')) displaySubject = 'Língua Portuguesa';
            if (lowerName.includes('tributario') || lowerName.includes('simplificada')) displaySubject = 'Direito Tributário';
            if (lowerName.includes('militar') || lowerName.includes('marinha')) displaySubject = 'Formação Militar-Naval';

            foundMaterials.push({
              id: idCounter++,
              title: entry.name.replace('.pdf', '').replace(/_/g, ' '),
              subject: displaySubject,
              filePath: full,
              fileName: entry.name,
              fileSize: stats.size,
              totalPages: 45,
              currentPage: 1,
              lastStudiedAt: new Date().toISOString()
            });
          }
        }
      };

      try {
        scanDir(pdfBaseDir);
        if (foundMaterials.length > 0) {
          this.state.materials = foundMaterials;
          this.save();
        }
      } catch (err) {
        console.warn('[V2 Database] Erro ao escanear PDFs:', err.message);
      }
    }

    // 2. Seed de Questões Oficiais
    if (this.state.questions.length === 0) {
      this.state.questions = [
        {
          id: 1,
          subject: 'Direito Tributário',
          topic: 'Princípio da Anterioridade e Legalidade',
          banca: 'FGV',
          year: 2024,
          statement: 'Sobre as limitações constitucionais ao poder de tributar, assinale a afirmativa correta quanto ao Princípio da Anterioridade Nonagesimal:',
          options: [
            'Aplica-se à fixação da base de cálculo do IPTU e do IPVA.',
            'Não se aplica ao IPI, que se sujeita apenas à anterioridade de exercício.',
            'Aplica-se às contribuições para a seguridade social, exigíveis após noventa dias da publicação da lei.',
            'Aplica-se à redução ou extinção de tributos de forma obrigatória.',
            'Não admite qualquer exceção expressa no texto constitucional.'
          ],
          correct_answer: 'C',
          explanation: 'Conforme art. 195, § 6º da CF/88, as contribuições sociais para a seguridade social submetem-se exclusivamente à anterioridade nonagesimal (noventena).'
        },
        {
          id: 2,
          subject: 'Formação Militar-Naval',
          topic: 'Estatuto dos Militares (Lei 6.880/80)',
          banca: 'DEnsM',
          year: 2024,
          statement: 'De acordo com o Estatuto dos Militares (Lei nº 6.880/1980), a hierarquia e a disciplina são a base institucional das Forças Armadas. A precedência entre praças da Marinha de mesma graduação é assegurada:',
          options: [
            'Pelo critério exclusivo de idade, prevalecendo o mais idoso.',
            'Pela antiguidade no posto ou na graduação, salvo nos casos de precedência funcional estabelecida em lei.',
            'Pela data de ingresso no Serviço Militar Inicial.',
            'Pela ordem alfabética de registro na caderneta de matrícula.',
            'Pela indicação discricionária do Comandante do Distrito Naval.'
          ],
          correct_answer: 'B',
          explanation: 'Art. 17 da Lei 6.880/1980: A antiguidade em cada posto ou graduação é regulada pela data da promoção ou nomeação, salvo nos casos de precedência funcional.'
        }
      ];
      this.save();
    }
  }

  // User & Carreiras
  getUser() { 
    return {
      ...this.state.user,
      horizon: this.getExamHorizonInfo()
    }; 
  }

  getCareers() { return Object.values(CAREERS_CATALOG); }
  
  getExamHorizonInfo() {
    const examDateStr = this.state.user.target_exam_date || '2027-03-15';
    const examDate = new Date(examDateStr);
    const today = new Date();
    
    // Diferença em dias corridos
    const diffMs = examDate.getTime() - today.getTime();
    const daysRemaining = Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
    
    const dailyHours = this.state.user.daily_hours_preset || 3;
    const totalAvailableHours = daysRemaining * dailyHours;
    
    const careerId = this.state.user.career_id || 'atrfb';
    const career = CAREERS_CATALOG[careerId] || CAREERS_CATALOG.atrfb;
    const blockMinutes = dailyHours === 4 ? 80 : 90;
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

  setCareer(careerId) {
    const career = CAREERS_CATALOG[careerId];
    if (career) {
      this.state.user.career_id = career.id;
      this.state.user.target_exam = career.name;
      const hours = this.state.user.daily_hours_preset || 3;
      const mode = this.state.user.ordering_mode || 'strategic_weight';

      // Atualizar blocos dos modelos para a nova carreira
      CYCLE_MODELS.meirelles.blocks = generateBlocksForCareer(career.id, hours, mode);
      CYCLE_MODELS.ebbinghaus.blocks = generateBlocksForCareer(career.id, hours, mode).slice(0, 4);
      CYCLE_MODELS.sessao_4_etapas.blocks = generateBlocksForCareer(career.id, hours, mode).slice(0, 3).map(b => ({ ...b, duration_minutes: 120 }));
      CYCLE_MODELS.maturacao.blocks = generateBlocksForCareer(career.id, hours, mode).slice(0, 3);
      
      // Resetar ponteiro de bloco ativo para 0
      Object.keys(this.state.cycle_models_state).forEach(k => {
        this.state.cycle_models_state[k].current_block_index = 0;
      });
      this.save();
    }
    return { user: this.getUser(), cycle: this.getCycleModels() };
  }

  setOrderingMode(mode = 'strategic_weight') {
    this.state.user.ordering_mode = mode;
    const hours = this.state.user.daily_hours_preset || 3;
    const careerId = this.state.user.career_id || 'atrfb';

    CYCLE_MODELS.meirelles.blocks = generateBlocksForCareer(careerId, hours, mode);
    CYCLE_MODELS.ebbinghaus.blocks = generateBlocksForCareer(careerId, hours, mode).slice(0, 4);
    this.save();
    return this.getCycleModels();
  }

  setExamHorizon(targetDate) {
    if (targetDate) {
      this.state.user.target_exam_date = targetDate;
      this.save();
    }
    return this.getExamHorizonInfo();
  }

  generateCustomCycle(dailyHours = 3, careerId = null, orderingMode = null, targetExamDate = null) {
    const targetCareer = careerId || this.state.user.career_id || 'atrfb';
    const hours = Math.max(1, Math.min(8, parseInt(dailyHours, 10) || 3));
    const mode = orderingMode || this.state.user.ordering_mode || 'strategic_weight';
    
    this.state.user.daily_hours_preset = hours;
    this.state.user.daily_goal_minutes = hours * 60;
    this.state.user.career_id = targetCareer;
    this.state.user.ordering_mode = mode;
    if (targetExamDate) {
      this.state.user.target_exam_date = targetExamDate;
    }

    const newBlocks = generateBlocksForCareer(targetCareer, hours, mode);
    CYCLE_MODELS.meirelles.blocks = newBlocks;
    CYCLE_MODELS.ebbinghaus.blocks = newBlocks.slice(0, 4);
    CYCLE_MODELS.sessao_4_etapas.blocks = newBlocks.slice(0, 3).map(b => ({ ...b, duration_minutes: 120 }));
    CYCLE_MODELS.maturacao.blocks = newBlocks.slice(0, 3);

    this.save();
    return {
      daily_hours: hours,
      daily_goal_minutes: hours * 60,
      career: CAREERS_CATALOG[targetCareer],
      blocks: newBlocks,
      horizon: this.getExamHorizonInfo(),
      cycle: this.getCycleModels()
    };
  }

  updateUser(updates) { 
    this.state.user = { ...this.state.user, ...updates }; 
    if (updates.daily_hours_preset) {
      this.state.user.daily_goal_minutes = updates.daily_hours_preset * 60;
    }
    this.save(); 
    return this.getUser(); 
  }

  // Materiais & Grifos
  getMaterials() { return this.state.materials; }
  getMaterialById(id) { return this.state.materials.find(m => m.id === parseInt(id, 10)); }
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
      id: Date.now().toString(),
      material_id: parseInt(data.material_id, 10),
      page_number: parseInt(data.page_number, 10),
      text: data.text,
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

  // -------------------------------------------------------------
  // INGESTÃO INTELIGENTE DE PDFS & MATRIZ DE CONHECIMENTO (CONCURSA AI)
  // -------------------------------------------------------------
  addMaterialWithKnowledge(materialData, aiKnowledge, generatedQuestions = [], generatedFlashcards = []) {
    const maxId = this.state.materials.reduce((max, m) => Math.max(max, m.id || 0), 0);
    const newId = maxId + 1;
    
    const newMaterial = {
      id: newId,
      title: materialData.title || materialData.fileName || `Apostila #${newId}`,
      subject: materialData.subject || 'Direito Tributário',
      fileName: materialData.fileName,
      filePath: materialData.filePath,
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

    // Cadastrar questões geradas no banco se houver
    if (Array.isArray(generatedQuestions) && generatedQuestions.length > 0) {
      let nextQId = this.state.questions.reduce((max, q) => Math.max(max, q.id || 0), 0) + 1;
      for (const q of generatedQuestions) {
        this.state.questions.push({
          id: nextQId++,
          subject: newMaterial.subject,
          banca: 'FGV (IA ConcursaAI)',
          year: 2026,
          statement: q.statement || q.question || 'Questão inédita gerada pela IA.',
          options: q.options || [
            { id: 'A', text: 'Opção A' },
            { id: 'B', text: 'Opção B' },
            { id: 'C', text: 'Opção C' },
            { id: 'D', text: 'Opção D' },
            { id: 'E', text: 'Opção E' }
          ],
          correct_answer: q.correct_answer || 'A',
          explanation: q.explanation || 'Justificativa fundamentada nos conceitos do PDF.',
          difficulty: q.difficulty || 'Média',
          material_id: newId
        });
      }
    }

    // Cadastrar flashcards gerados se houver
    if (Array.isArray(generatedFlashcards) && generatedFlashcards.length > 0) {
      for (const fc of generatedFlashcards) {
        this.state.flashcards.push({
          id: Date.now().toString() + Math.random().toString(36).substring(2, 6),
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

    // Atribuição de XP pela importação inteligente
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
    const qLower = (query || '').toLowerCase();
    const words = qLower.split(/\s+/).filter(w => w.length > 2);
    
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

  getFlashcards(subject) {
    if (!subject) return this.state.flashcards;
    return this.state.flashcards.filter(f => f.subject.toLowerCase().includes(subject.toLowerCase()));
  }

  // Questões & Treino
  getQuestions(subject) {
    if (!subject) return this.state.questions;
    return this.state.questions.filter(q => q.subject.toLowerCase().includes(subject.toLowerCase()));
  }
  recordAnswer(data) {
    const isCorrect = data.chosen_option === data.correct_answer;
    const rec = {
      id: Date.now().toString(),
      question_id: data.question_id,
      chosen_option: data.chosen_option,
      is_correct: isCorrect,
      answered_at: new Date().toISOString()
    };
    this.state.answers.push(rec);

    if (isCorrect) {
      this.state.user.total_xp += 10;
    } else {
      const exists = this.state.error_notebook.some(e => e.question_id === data.question_id);
      if (!exists) {
        this.state.error_notebook.push({
          id: Date.now().toString(),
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

  getErrorNotebook() { return this.state.error_notebook; }

  // -------------------------------------------------------------
  // OS 5 MODELOS DE CICLOS DE ESTUDO & TROCA INTERATIVA
  // -------------------------------------------------------------
  getCycleModels() {
    const userCareer = this.state.user.career_id || 'atrfb';
    const hours = this.state.user.daily_hours_preset || 3;
    const mode = this.state.user.ordering_mode || 'strategic_weight';

    // Assegurar blocos alinhados com a carreira ativa e ordenação selecionada
    CYCLE_MODELS.meirelles.blocks = generateBlocksForCareer(userCareer, hours, mode);

    return {
      active_model_id: this.state.active_cycle_model_id,
      active_career_id: userCareer,
      daily_hours: hours,
      ordering_mode: mode,
      horizon: this.getExamHorizonInfo(),
      models: Object.values(CYCLE_MODELS).map(m => {
        const modelState = this.state.cycle_models_state[m.id] || { current_block_index: 0, total_completed_blocks: 0 };
        return {
          ...m,
          current_block_index: modelState.current_block_index || 0,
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
    state.current_block_index = (state.current_block_index + 1) % model.blocks.length;
    state.total_completed_blocks += 1;
    this.state.user.total_xp += 20;

    if (modelId === 'ebbinghaus') {
      const finishedBlock = model.blocks[state.current_block_index];
      this.state.scheduled_reviews.push({
        id: Date.now().toString(),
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

  getRedacaoInfo(careerId) {
    const activeCareerId = careerId || this.state.user.career_id || 'atrfb';
    const career = CAREERS_CATALOG[activeCareerId] || CAREERS_CATALOG.atrfb;
    return {
      career_id: activeCareerId,
      career_name: career.name,
      banca: career.banca,
      redacao: career.redacao_info
    };
  }

  // -------------------------------------------------------------
  // BANCO DE REDAÇÕES PADRÃO OURO (NOTA MÁXIMA 100/100)
  // -------------------------------------------------------------
  getGoldStandardEssays(careerId = null, themeId = null) {
    if (!this.state.gold_standard_essays) {
      this.state.gold_standard_essays = [...DEFAULT_GOLD_STANDARD_ESSAYS];
      this.save();
    }

    let list = this.state.gold_standard_essays;
    if (careerId) {
      list = list.filter(e => e.career_id === careerId || e.career_id === 'all');
    }
    if (themeId) {
      list = list.filter(e => e.theme_id === themeId);
    }
    return list;
  }

  getGoldStandardEssayById(id) {
    const list = this.getGoldStandardEssays();
    return list.find(e => e.id === id) || null;
  }

  getGoldStandardByThemeOrTitle(themeTitle, careerId = null) {
    const list = this.getGoldStandardEssays(careerId);
    if (!themeTitle) return list[0] || null;
    const tLower = themeTitle.toLowerCase();
    
    // Tenta match exato ou por palavras-chave
    const found = list.find(e => 
      e.title.toLowerCase().includes(tLower) || 
      tLower.includes(e.title.toLowerCase()) ||
      (e.area && tLower.includes(e.area.toLowerCase()))
    );
    return found || list[0] || null;
  }

  addGoldStandardEssay(essayData) {
    if (!this.state.gold_standard_essays) {
      this.state.gold_standard_essays = [...DEFAULT_GOLD_STANDARD_ESSAYS];
    }
    const newId = `gold_custom_${Date.now()}`;
    const newEssay = {
      id: newId,
      career_id: essayData.career_id || this.state.user.career_id || 'atrfb',
      theme_id: essayData.theme_id || null,
      title: essayData.title || 'Redação Modelo Sem Título',
      area: essayData.area || 'Direito Tributário',
      banca: essayData.banca || 'FGV',
      score: essayData.score || '100/100 (Nota Máxima)',
      author_type: essayData.author_type || 'Auditor Fiscal / Espelho Padrão Ouro',
      essay_text: essayData.essay_text || '',
      structure_breakdown: essayData.structure_breakdown || [
        { paragraph: 1, type: 'Introdução / Tese', text: essayData.essay_text?.slice(0, 150) || '', explanation: 'Apresentação direta do tema e tese jurídica.' },
        { paragraph: 2, type: 'Desenvolvimento 1', text: essayData.essay_text?.slice(150, 400) || '', explanation: 'Fundamentação legal e jurisprudencial estrita.' },
        { paragraph: 3, type: 'Conclusão / Remédio', text: essayData.essay_text?.slice(400) || '', explanation: 'Solução técnica e fechamento formal.' }
      ],
      legal_citations: essayData.legal_citations || [],
      gold_tips: essayData.gold_tips || ['Utilize conectivos interparágrafos', 'Fundamente com artigo de lei e súmula vinculante'],
      created_at: new Date().toISOString()
    };

    this.state.gold_standard_essays.push(newEssay);
    this.save();
    return newEssay;
  }
}

export const db = new LocalV2Database();

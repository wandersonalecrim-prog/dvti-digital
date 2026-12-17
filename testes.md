# DVTI DIGITAL 2.0

## CONTROLE DE TESTES E HOMOLOGAÇÃO

Prefeitura Municipal de Nova Lima
SEMAD | Divisão Municipal de Transportes

Data de criação: 15/12/2026
Versão do documento: 1.0

---

## 1. OBJETIVO

Registrar os testes realizados durante o desenvolvimento
do DVTI Digital 2.0, garantindo a qualidade, segurança,
rastreabilidade e funcionamento do sistema antes de sua
implantação definitiva.

---

## 2. CLASSIFICAÇÃO DOS TESTES

- PENDENTE: teste ainda não realizado.
- EM TESTE: funcionalidade em avaliação.
- APROVADO: funcionalidade validada.
- REPROVADO: funcionalidade apresentou falha.
- CORRIGIDO: falha corrigida, aguardando novo teste.
- BLOQUEADO: depende de outra funcionalidade.

---

## 3. AUTENTICAÇÃO E SEGURANÇA

| ID | Funcionalidade | Status |
|---|---|---|
| TST-001 | Login com credenciais válidas | APROVADO |
| TST-002 | Login com senha incorreta | APROVADO |
| TST-003 | Recuperação de senha | APROVADO |
| TST-004 | Alteração de senha | PENDENTE |
| TST-005 | Encerramento de sessão | APROVADO |
| TST-006 | Controle de acesso por perfil | PENDENTE |
| TST-007 | Bloqueio de acesso não autorizado | APROVADO |
| TST-008 | Segurança das tabelas no Supabase | PENDENTE |
| TST-009 | Expiração de sessão | PENDENTE |
| TST-010 | Proteção de dados pessoais | PENDENTE |

---

## 4. MÓDULO DO SOLICITANTE

| ID | Funcionalidade | Status |
|---|---|---|
| TST-011 | Cadastro de solicitação | PENDENTE |
| TST-012 | Geração de protocolo | PENDENTE |
| TST-013 | Validação de campos obrigatórios | PENDENTE |
| TST-014 | Seleção do tipo de veículo | PENDENTE |
| TST-015 | Data e horário de embarque | PENDENTE |
| TST-016 | Informação de retorno | PENDENTE |
| TST-017 | Consulta de solicitações | PENDENTE |
| TST-018 | Cancelamento de solicitação | PENDENTE |
| TST-019 | Acompanhamento da situação | PENDENTE |
| TST-020 | Bloqueio de solicitações fora do expediente | PENDENTE |

---

## 5. MÓDULO DE GESTÃO DVTI

| ID | Funcionalidade | Status |
|---|---|---|
| TST-021 | Acesso ao painel de gestão | APROVADO |
| TST-022 | Listagem de solicitações | APROVADO |
| TST-023 | Filtro por protocolo | APROVADO |
| TST-024 | Filtro por secretaria | APROVADO |
| TST-025 | Filtro por situação | APROVADO |
| TST-026 | Filtro por tipo de veículo | PENDENTE |
| TST-027 | Filtro por período | PENDENTE |
| TST-028 | Deferimento de solicitação | PENDENTE |
| TST-029 | Indeferimento com justificativa | PENDENTE |
| TST-030 | Alocação de motorista | PENDENTE |
| TST-031 | Alocação de veículo | PENDENTE |
| TST-032 | Alteração de programação | PENDENTE |
| TST-033 | Prevenção de conflito de horários | PENDENTE |
| TST-034 | Histórico de alterações | PENDENTE |
| TST-035 | Exportação de relatórios | PENDENTE |

---

## 6. MÓDULO DO MOTORISTA

| ID | Funcionalidade | Status |
|---|---|---|
| TST-036 | Acesso ao painel do motorista | PENDENTE |
| TST-037 | Visualização da programação | PENDENTE |
| TST-038 | Confirmação de recebimento | PENDENTE |
| TST-039 | Início do atendimento | PENDENTE |
| TST-040 | Registro de KM inicial | PENDENTE |
| TST-041 | Registro de KM final | PENDENTE |
| TST-042 | Finalização do atendimento | PENDENTE |
| TST-043 | Registro de ocorrências | PENDENTE |
| TST-044 | Preenchimento da Parte Diária | PENDENTE |

---

## 7. REGRAS OPERACIONAIS

| ID | Funcionalidade | Status |
|---|---|---|
| TST-045 | Expediente das 08h às 17h | PENDENTE |
| TST-046 | Bloqueio aos sábados e domingos | PENDENTE |
| TST-047 | Bloqueio em feriados | PENDENTE |
| TST-048 | Antecedência de 2 horas úteis para carro | PENDENTE |
| TST-049 | Antecedência de 2 horas úteis para moto | PENDENTE |
| TST-050 | Antecedência de 3 dias úteis para van | PENDENTE |
| TST-051 | Antecedência de 5 dias úteis para micro-ônibus | PENDENTE |
| TST-052 | Antecedência de 5 dias úteis para ônibus | PENDENTE |
| TST-053 | Tolerância de 10 minutos | PENDENTE |
| TST-054 | Mensagens automáticas | PENDENTE |

---

## 8. VERSÃO MOBILE E PWA

| ID | Funcionalidade | Status |
|---|---|---|
| TST-055 | Layout responsivo | PENDENTE |
| TST-056 | Compatibilidade com Android | PENDENTE |
| TST-057 | Compatibilidade com iOS | PENDENTE |
| TST-058 | Instalação no celular do motorista | PENDENTE |
| TST-059 | Instalação no celular do solicitante | PENDENTE |
| TST-060 | Ícone do aplicativo | PENDENTE |
| TST-061 | Notificações de programação | PENDENTE |
| TST-062 | Atualização da versão instalada | PENDENTE |

---

## 9. RELATÓRIOS E INDICADORES

| ID | Funcionalidade | Status |
|---|---|---|
| TST-063 | Relatório por secretaria | PENDENTE |
| TST-064 | Relatório por veículo | PENDENTE |
| TST-065 | Relatório por motorista | PENDENTE |
| TST-066 | Relatório de quilometragem | PENDENTE |
| TST-067 | Indicadores de atendimento | PENDENTE |
| TST-068 | Indicadores de indeferimento | PENDENTE |
| TST-069 | Exportação de dados | PENDENTE |

---

## 10. REGISTRO DE FALHAS

Modelo de registro:

- Identificação da falha:
- Data:
- Teste relacionado:
- Funcionalidade:
- Descrição do problema:
- Resultado esperado:
- Resultado encontrado:
- Evidência:
- Prioridade:
- Correção aplicada:
- Resultado do novo teste:
- Status:

---

## 11. CRITÉRIOS DE HOMOLOGAÇÃO

- Validar todas as funcionalidades essenciais.
- Corrigir todas as falhas críticas.
- Validar as regras operacionais do DVTI.
- Testar os diferentes perfis de acesso.
- Garantir a segurança das informações.
- Validar a utilização em computadores e celulares.
- Realizar testes integrados entre os módulos.
- Realizar projeto piloto antes da implantação.
- Obter aprovação da gestão do DVTI.

---

## 12. RESUMO INICIAL DOS TESTES

- Total de testes cadastrados: 69
- Testes registrados como aprovados: 10
- Testes pendentes: 59
- Testes reprovados registrados: 0

Os testes anteriormente aprovados deverão ser
revalidados antes da homologação definitiva.

---

## 13. HISTÓRICO DE ATUALIZAÇÕES

### 15/12/2026 - Versão 1.0

- Criação do documento de controle de testes.
- Cadastro inicial de 69 testes.
- Registro das validações anteriores.
- Inclusão das regras operacionais do DVTI.
- Inclusão dos testes de segurança.
- Inclusão dos testes da versão mobile e PWA.
- Definição dos critérios de homologação.

---

DVTI DIGITAL 2.0
Sistema Integrado de Gestão de Transportes

SEMAD | Divisão Municipal de Transportes
Prefeitura Municipal de Nova Lima

## 17/12/2026 - MEL-017 - Segurança da sessão

- Acesso autorizado do administrador: aprovado.
- Bloqueio do painel sem internet: aprovado.
- Restabelecimento após reconexão: aprovado.
- Proteção após logout: aprovado.
- Bloqueio de acesso direto sem autenticação: aprovado.
- Encerramento de sessão em duas abas: pendente.
- Validação em Android e iPhone: pendente.

Situação: EM TESTES.

## 17/12/2026 - MEL-003 - Concordância textual

- Singular: aprovado.
- Plural: aprovado.
- Zero registros: aprovado.

Situação: CONCLUÍDA na versão web.

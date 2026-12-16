# PRD MASTER - DVTI DIGITAL 2.0

## Documento de Requisitos do Produto

Prefeitura Municipal de Nova Lima
Secretaria Municipal de Administração - SEMAD
Divisão Municipal de Transportes - DVTI

Versão do documento: 1.0
Data de criação: 14/12/2026
Situação: Em desenvolvimento e validação

---

## 01. OBJETIVO DO PROJETO

Desenvolver um Sistema Integrado de Gestão de Transportes
para a Prefeitura Municipal de Nova Lima, proporcionando
controle operacional, administrativo, financeiro e gerencial
dos serviços de transporte municipal.

Objetivos específicos:

- Centralizar as solicitações de transporte.
- Automatizar os processos operacionais.
- Reduzir controles manuais e planilhas paralelas.
- Melhorar a utilização da frota.
- Controlar veículos e motoristas.
- Digitalizar a Parte Diária.
- Monitorar quilometragem.
- Controlar despesas.
- Produzir indicadores gerenciais.
- Garantir autonomia tecnológica ao município.
- Melhorar a qualidade dos atendimentos.

---

## 02. PREMISSAS DO PROJETO

- Sistema independente do MarkCarro.
- Desenvolvimento orientado pelo PRD MASTER.
- Preservação dos códigos existentes.
- Preservação da estrutura do Supabase.
- Versionamento permanente no GitHub.
- Desenvolvimento por etapas.
- Validação antes da implantação.
- Utilização inicial de dados fictícios.
- Interface em português brasileiro.
- Compatibilidade com computadores e celulares.
- Fuso horário America/Sao_Paulo.
- Priorização de soluções de baixo custo.
- Segurança e proteção dos dados pessoais.

---

## 03. ARQUITETURA TECNOLÓGICA

### Banco de dados

- Supabase.
- PostgreSQL.
- Row Level Security - RLS.
- Funções SQL.
- Relacionamentos.
- Gatilhos.
- Validações de integridade.

### Autenticação

- Supabase Auth.
- Login por e-mail e senha.
- Recuperação de senha.
- Controle de sessão.
- Controle de acesso por perfil.

### Interface

- HTML.
- CSS.
- JavaScript.
- Design responsivo.

### Desenvolvimento e versionamento

- GitHub.
- GitHub Codespaces.
- ChatGPT como apoio ao desenvolvimento.

### Hospedagem definitiva

A definir após validação técnica e institucional.

---

## 04. IDENTIDADE VISUAL

- Identidade institucional da Prefeitura de Nova Lima.
- Identificação da SEMAD e do DVTI.
- Predominância de azul institucional.
- Interface moderna e intuitiva.
- Menu lateral administrativo.
- Indicadores em cartões.
- Tabelas com filtros.
- Gráficos gerenciais.
- Interface simplificada para motoristas.
- Compatibilidade com dispositivos móveis.
- Atendimento aos requisitos de acessibilidade.

---

## 05. PERFIS DE ACESSO

### Administrador

- Gestão geral do sistema.
- Cadastro de usuários.
- Cadastro de secretarias.
- Cadastro de veículos e motoristas.
- Controle de permissões.
- Gestão de solicitações.
- Programação.
- Relatórios.
- Auditoria.
- Configurações.

### Programador DVTI

- Analisar solicitações.
- Deferir e indeferir pedidos.
- Programar atendimentos.
- Alocar veículos e motoristas.
- Reprogramar atendimentos.
- Cancelar programações.
- Acompanhar a operação.
- Registrar ocorrências.

### Solicitante

- Registrar solicitações.
- Consultar protocolos.
- Acompanhar situações.
- Consultar histórico.
- Solicitar cancelamentos.
- Receber notificações.

### Motorista

- Consultar programação.
- Confirmar atendimento.
- Realizar checklist.
- Abrir Parte Diária.
- Registrar quilometragem inicial.
- Iniciar atendimento.
- Finalizar atendimento.
- Registrar ocorrências.
- Registrar quilometragem final.
- Encerrar Parte Diária.

---

## 06. AUTENTICAÇÃO E SEGURANÇA

- Login por e-mail e senha.
- Recuperação de senha.
- Validação de usuários ativos.
- Redirecionamento conforme perfil.
- Encerramento de sessão.
- Proteção das páginas internas.
- Controle de acesso no banco de dados.
- Isolamento de dados por perfil e secretaria.
- Registro de ações administrativas.
- Proteção contra acessos não autorizados.

Nunca utilizar chaves secretas ou service_role
no código disponibilizado ao navegador.

A segurança não deverá depender exclusivamente
das validações realizadas na interface.

---

## 07. CADASTRO DE SECRETARIAS

Campos mínimos:

- Nome.
- Sigla.
- Responsável.
- Contato institucional.
- Situação ativa ou inativa.
- Pontos focais autorizados.

Regra operacional:

Até dois pontos focais autorizados por secretaria.

---

## 08. CADASTRO DE USUÁRIOS E SOLICITANTES

- Nome completo.
- Matrícula.
- Secretaria.
- Setor.
- Cargo ou função.
- Telefone.
- E-mail institucional.
- Perfil de acesso.
- Situação cadastral.

O cadastro deverá ser autorizado pela administração.

---

## 09. CADASTRO DE MOTORISTAS

- Nome completo.
- Matrícula ou identificação.
- Vínculo funcional.
- Secretaria.
- Telefone.
- E-mail.
- Número da CNH.
- Categoria da CNH.
- Validade da CNH.
- Situação cadastral.
- Disponibilidade operacional.

Implementar alertas de vencimento da CNH.

---

## 10. CADASTRO DE VEÍCULOS

- Placa.
- Marca.
- Modelo.
- Ano.
- Categoria.
- Capacidade de passageiros.
- Secretaria responsável.
- Tipo de propriedade.
- Contrato de locação.
- Tipo de combustível.
- Quilometragem atual.
- Situação operacional.
- Validade da documentação.

### Categorias

- Carro hatch.
- Sedan.
- Caminhonete.
- Motocicleta.
- Doblò.
- Furgão.
- Van.
- Micro-ônibus.
- Ônibus.
- Outros.

### Situações operacionais

- Disponível.
- Reservado.
- Em atendimento.
- Em manutenção.
- Indisponível.
- Inativo.

---

## 11. SOLICITAÇÕES DE TRANSPORTE

Campos obrigatórios e complementares:

- Protocolo automático.
- Data e hora da solicitação.
- Nome do solicitante.
- Secretaria.
- Telefone de contato.
- Data do atendimento.
- Horário de embarque.
- Local de embarque.
- Destino.
- Finalidade.
- Quantidade de passageiros.
- Tipo de veículo.
- Necessidade de retorno.
- Data e horário de retorno, quando aplicável.
- Observações.

Mensagem após registro válido:

"Solicitação registrada. Aguardando análise DVTI."

O registro da solicitação não representa aprovação
automática do atendimento.

---

## 12. REGRAS OPERACIONAIS DO DVTI

### Horário de recebimento

- Segunda a sexta-feira.
- Das 08h00 às 17h00.
- Bloqueio das 17h01 às 07h59.
- Bloqueio aos sábados.
- Bloqueio aos domingos.
- Bloqueio em feriados cadastrados.

### Antecedência mínima

| Tipo de veículo | Prazo mínimo |
|---|---|
| Carro | 2 horas úteis |
| Motocicleta | 2 horas úteis |
| Caminhonete | 2 horas úteis - a validar |
| Van | 3 dias úteis |
| Micro-ônibus | 5 dias úteis |
| Ônibus | 5 dias úteis |

O cálculo deverá considerar expediente,
dias úteis e calendário de feriados.

Os prazos deverão ser parametrizáveis.

### Solicitações fora do prazo

Impedir o registro de solicitações que não
atendam aos requisitos estabelecidos.

Mensagem:

"Solicitação fora do prazo estabelecido pelo DVTI."

### Tolerância de embarque

- Tolerância de 10 minutos.
- Registro de atraso.
- Registro de não comparecimento.

### Deslocamentos para Belo Horizonte

Concentrar demandas em uma ida diária,
quando operacionalmente aplicável.

### Serviço de motoboy

Horários de referência para atendimento da sede:

- 09h00.
- 14h00.

---

## 13. GESTÃO DAS SOLICITAÇÕES

### Filtros

- Protocolo.
- Secretaria.
- Solicitante.
- Situação.
- Tipo de veículo.
- Data de embarque.
- Motorista.
- Veículo.

### Fluxo operacional

1. Solicitação registrada.
2. Aguardando análise.
3. Em análise.
4. Deferida ou indeferida.
5. Programada.
6. Confirmada pelo motorista.
7. Em atendimento.
8. Concluída.

Situações complementares:

- Cancelada.
- Reprogramada.
- Não comparecimento.

O indeferimento deverá exigir justificativa.

Todas as alterações deverão possuir histórico.

Os estados deverão respeitar a estrutura existente
no banco de dados.

---

## 14. PROGRAMAÇÃO DE TRANSPORTE

- Agenda diária.
- Agenda semanal.
- Agenda mensal.
- Seleção de solicitações deferidas.
- Alocação de veículos.
- Alocação de motoristas.
- Horário previsto de saída.
- Horário previsto de retorno.
- Agrupamento de demandas compatíveis.
- Reprogramação.
- Cancelamento.
- Confirmação pelo motorista.

### Validações obrigatórias

- Impedir sobreposição de horários de veículos.
- Impedir sobreposição de horários de motoristas.
- Impedir utilização de veículos indisponíveis.
- Impedir utilização de veículos em manutenção.
- Validar capacidade de passageiros.
- Validar habilitação do motorista.

---

## 15. PORTAL DO MOTORISTA

Interface prioritariamente destinada a celulares.

### Tela inicial

- Identificação do motorista.
- Data atual.
- Veículo alocado.
- Programações do dia.
- Próximo atendimento.
- Situação da jornada.

### Funcionalidades

- Confirmar programação.
- Consultar detalhes do atendimento.
- Realizar checklist.
- Iniciar atendimento.
- Finalizar atendimento.
- Informar quilometragem.
- Registrar ocorrências.
- Encerrar jornada.

Somente o motorista autorizado poderá confirmar
e executar suas programações.

Preservar a função existente confirmar_programacao,
verificando sua integração e segurança.

---

## 16. PARTE DIÁRIA DIGITAL

### Abertura da jornada

- Data.
- Motorista.
- Veículo.
- Horário inicial.
- Quilometragem inicial.
- Checklist veicular.

### Checklist

- Pneus.
- Iluminação.
- Freios.
- Documentação.
- Condições gerais.
- Registro de irregularidades.

Irregularidades deverão ser avaliadas conforme
o procedimento operacional do DVTI.

### Durante a jornada

- Corridas realizadas.
- Origem.
- Destino.
- Horários.
- Quilometragem.
- Ocorrências.
- Observações.

### Encerramento

- Horário final.
- Quilometragem final.
- Quilometragem percorrida.
- Justificativa de divergências.
- Confirmação do motorista.

Impedir quilometragem final inferior à inicial.

Disponibilizar consulta e exportação para conferência.

---

## 17. CONTROLE DE QUILOMETRAGEM

Relatórios por:

- Placa.
- Veículo.
- Motorista.
- Secretaria.
- Dia.
- Semana.
- Mês.
- Ano.

Indicadores:

- Quilometragem total.
- Média diária.
- Média mensal.
- Veículos mais utilizados.
- Veículos menos utilizados.
- Veículos sem utilização.
- Divergências de quilometragem.
- Quilometragem não vinculada a atendimentos.

Tratar duplicidades e inconsistências nos registros.

---

## 18. ABASTECIMENTO

Módulo de expansão.

- Importação de dados do Vale Card.
- Controle por placa.
- Controle por secretaria.
- Identificação do motorista.
- Tipo de combustível.
- Litros abastecidos.
- Valor unitário.
- Valor total.
- Quilometragem.
- Consumo médio.
- Comparação mensal.
- Identificação de inconsistências.
- Metas de redução de consumo.
- Avaliação de integração com o Ábaco.

---

## 19. MANUTENÇÃO

Módulo de expansão.

- Manutenção preventiva.
- Manutenção corretiva.
- Solicitações de manutenção.
- Controle de orçamentos.
- Histórico por veículo.
- Controle de peças e serviços.
- Cadastro de fornecedores.
- Controle financeiro.
- Tempo de indisponibilidade.
- Alertas de revisão.
- Controle por placa e secretaria.

---

## 20. MULTAS E OCORRÊNCIAS

Módulo de expansão.

- Registro de infrações.
- Identificação do condutor.
- Placa.
- Data.
- Valor.
- Prazo de identificação.
- Situação administrativa.
- Registro de acidentes.
- Registro de avarias.
- Histórico de ocorrências.

Observar a legislação municipal e os procedimentos
administrativos aplicáveis.

---

## 21. DASHBOARD GERENCIAL

### Indicadores operacionais

- Total de solicitações.
- Aguardando análise.
- Deferidas.
- Indeferidas.
- Programadas.
- Concluídas.
- Índice de atendimento.
- Antecedência média.
- Antecedência mediana.
- Solicitações fora do prazo.

### Indicadores de frota

- Veículos cadastrados.
- Veículos ativos.
- Veículos disponíveis.
- Veículos em atendimento.
- Veículos em manutenção.
- Taxa de utilização.
- Quilometragem por secretaria.
- Motoristas cadastrados.

### Indicadores financeiros

Após implantação dos módulos correspondentes:

- Despesas com abastecimento.
- Despesas com manutenção.
- Custos por veículo.
- Custos por secretaria.
- Evolução mensal.
- Economia obtida.

---

## 22. RELATÓRIOS

- Solicitações de transporte.
- Programação diária.
- Atendimentos por motorista.
- Utilização dos veículos.
- Parte Diária.
- Quilometragem.
- Indeferimentos.
- Abastecimento.
- Manutenção.
- Indicadores de desempenho.

Prever exportação em PDF e Excel.

Respeitar as permissões de cada perfil.

---

## 23. NOTIFICAÇÕES

- Nova solicitação.
- Deferimento.
- Indeferimento.
- Programação.
- Alteração de programação.
- Cancelamento.
- Ocorrências.
- Vencimento de documentos.
- Revisões veiculares.

Avaliar futuras integrações por e-mail e WhatsApp,
considerando custos, segurança e autorização.

---

## 24. BANCO DE DADOS

Preservar a estrutura existente no Supabase.

Antes de criar novas tabelas ou funções:

1. Conferir a estrutura existente.
2. Verificar relacionamentos.
3. Verificar funções SQL.
4. Verificar gatilhos.
5. Verificar políticas RLS.
6. Avaliar impactos.
7. Realizar testes.

Não duplicar estruturas existentes.

Não realizar alterações destrutivas sem
validação e estratégia de recuperação.

---

## 25. SEGURANÇA E LGPD

- Princípio do menor privilégio.
- Controle de acesso por perfil.
- Isolamento de dados.
- Proteção de dados pessoais.
- Comunicação HTTPS.
- Registro de auditoria.
- Gestão segura de credenciais.
- Controle de sessões.
- Rotina de backup.
- Plano de recuperação.
- Validação das políticas RLS.

Dados reais somente deverão ser utilizados
após autorização e validação institucional.

---

## 26. ETAPAS DE IMPLANTAÇÃO

### Fase 1 - Preservação e diagnóstico

- Levantamento do desenvolvimento existente.
- Preservação dos códigos.
- Conferência do banco de dados.
- Elaboração do PRD MASTER.

### Fase 2 - MVP operacional

- Autenticação.
- Recuperação de senha.
- Perfis de acesso.
- Cadastros básicos.
- Solicitações.
- Análise DVTI.
- Programação.
- Portal do motorista.

### Fase 3 - Controle operacional

- Parte Diária.
- Checklist.
- Quilometragem.
- Ocorrências.
- Relatórios.
- Dashboard.

### Fase 4 - Testes integrados

- Testes dos quatro perfis.
- Testes de autenticação.
- Testes de antecedência.
- Testes de feriados.
- Testes de programação.
- Testes de conflitos de horários.
- Testes de segurança.
- Testes em celulares.

### Fase 5 - Projeto piloto

- Seleção de usuários.
- Seleção de motoristas.
- Seleção de secretarias.
- Acompanhamento operacional.
- Registro de melhorias.
- Correção de inconsistências.

### Fase 6 - Expansão

- Abastecimento.
- Manutenção.
- Multas.
- Indicadores financeiros.
- Integrações institucionais.

---

## 27. CRITÉRIOS DE ACEITE DO MVP

O sistema somente deverá ser considerado apto
para implantação piloto quando:

- Os quatro perfis acessarem corretamente.
- A recuperação de senha estiver funcional.
- As permissões estiverem validadas.
- As regras operacionais forem respeitadas.
- O DVTI conseguir analisar solicitações.
- A programação impedir conflitos.
- O motorista conseguir executar atendimentos.
- Os dados permanecerem íntegros.
- Os testes de segurança forem aprovados.
- A interface funcionar em computadores e celulares.
- As funcionalidades previstas para o piloto
  estiverem devidamente documentadas e testadas.

---

## 28. METODOLOGIA DE DESENVOLVIMENTO

Cada etapa deverá seguir o fluxo:

1. Conferência do requisito no PRD.
2. Análise da estrutura existente.
3. Desenvolvimento ou correção.
4. Execução do teste.
5. Validação do resultado.
6. Registro de melhorias identificadas.
7. Registro do teste realizado.
8. Commit no GitHub.
9. Push para o repositório.
10. Atualização da documentação.

Não considerar funcionalidades concluídas
somente pela existência de código ou interface.

---

## 29. DOCUMENTAÇÃO DO PROJETO

| Arquivo | Finalidade |
|---|---|
| README.md | Apresentação geral do sistema |
| prd_master.md | Requisitos e regras operacionais |
| melhorias.md | Registro permanente de melhorias |
| testes.md | Histórico de testes e validações |

Todos os documentos deverão ser versionados
no GitHub.

---

## 30. CONTROLE INICIAL DE ANDAMENTO

Posição em 14/12/2026.

| Módulo | Situação |
|---|---|
| PRD MASTER | Elaborado |
| Estrutura Supabase | Existente - auditoria pendente |
| Conexão Supabase | Validada |
| Login administrativo | Validado |
| Recuperação de senha | Fluxo funcional validado |
| Dashboard administrativo | Carregamento validado |
| Gestão de solicitações | Em validação |
| Filtro por protocolo | Validado |
| Filtro por situação | Validado |
| Filtro por secretaria | Validado |
| Filtro por tipo de veículo | Em validação |
| Filtro por data | A validar |
| Programação | A validar integralmente |
| Portal do solicitante | A validar integralmente |
| Portal do motorista | A validar integralmente |
| Parte Diária | A conferir |
| Quilometragem | A conferir |
| Abastecimento | Expansão futura |
| Manutenção | Expansão futura |
| Segurança e permissões | Validação integral pendente |
| Projeto piloto | Pendente |

---

## 31. HISTÓRICO DE ATUALIZAÇÕES

### 14/12/2026 - Versão 1.0

- Consolidação dos requisitos do DVTI Digital.
- Definição das regras operacionais.
- Definição dos módulos do sistema.
- Definição dos critérios de aceite.
- Registro da metodologia de desenvolvimento.
- Incorporação do controle de melhorias.
- Incorporação do controle de testes.
- Registro da posição inicial do projeto.

---

DVTI DIGITAL 2.0
Sistema Integrado de Gestão de Transportes

SEMAD | Divisão Municipal de Transportes
Prefeitura Municipal de Nova Lima
---

## Requisitos obrigatórios adicionais - 16/12/2026

### 1. Controle de execução das viagens

O DVTI Digital 2.0 deverá exigir o registro
da quilometragem em todos os atendimentos
programados pelo sistema.

#### Regras de negócio

- KM inicial obrigatório antes de iniciar a viagem.
- KM final obrigatório para concluir a viagem.
- KM final não poderá ser inferior ao KM inicial.
- Cálculo automático da quilometragem percorrida.
- Registro de data e hora de início e término.
- Vinculação ao veículo, motorista e solicitação.
- Integração automática com a Parte Diária.
- Histórico de quilometragem por veículo.
- Relatórios por motorista, secretaria e período.
- Impedir a conclusão de viagens com dados pendentes.

### 2. Avaliação obrigatória dos atendimentos

Todo atendimento concluído deverá ser avaliado
pelo respectivo solicitante.

#### Regras de negócio

- Avaliação obrigatória de 1 a 5 estrelas.
- Campo opcional para comentários e sugestões.
- Uma avaliação por atendimento concluído.
- Bloqueio de novas solicitações enquanto houver
  avaliações pendentes.
- Identificação dos atendimentos não avaliados.
- Liberação automática após a regularização
  de todas as avaliações pendentes.
- Indicadores de satisfação dos usuários.
- Relatórios por motorista, secretaria e período.
- Histórico de avaliações para análise gerencial.

#### Mensagem de bloqueio

Você possui atendimentos pendentes de avaliação.
Realize as avaliações para solicitar um novo
transporte.

### 3. Cumprimento obrigatório da Cartilha DVTI

O sistema deverá validar automaticamente os
prazos e horários antes de permitir o registro
de uma nova solicitação.

#### 3.1. Prazos mínimos por tipo de veículo

- Carros: 2 horas úteis.
- Motocicletas: 2 horas úteis.
- Vans: 3 dias úteis.
- Micro-ônibus: 5 dias úteis.
- Ônibus: 5 dias úteis.
- Deslocamentos fora da região central:
  orientar maior antecedência possível.

#### 3.2. Atendimentos fora do horário regular

- Embarques antes das 08h:
  solicitar até as 16h do dia útil anterior.

- Atendimentos após as 17h:
  antecedência mínima de 12 horas.

- Quando houver mais de uma regra aplicável,
  prevalecerá sempre o maior prazo.

#### 3.3. Horário de recebimento de solicitações

- Segunda a sexta-feira.
- Das 08h às 17h.
- Bloqueio das 17h01 às 07h59.
- Bloqueio aos sábados e domingos.
- Bloqueio nos feriados cadastrados.
- Utilizar o horário oficial de Brasília.

#### 3.4. Calendário operacional

- Cadastro de feriados nacionais.
- Cadastro de feriados estaduais.
- Cadastro de feriados municipais.
- Possibilidade de cadastrar pontos facultativos.
- Possibilidade de cadastrar suspensões de expediente.
- Cálculo automático dos dias e horas úteis.

#### 3.5. Bloqueios automáticos

O sistema deverá impedir o envio quando:

- A antecedência mínima não for respeitada.
- A solicitação estiver fora do horário permitido.
- A data de embarque for inválida ou anterior
  ao momento da solicitação.
- Existirem avaliações pendentes.
- Os campos obrigatórios não forem preenchidos.
- O horário de retorno for incompatível
  com o horário de embarque.

#### 3.6. Mensagens ao solicitante

Informar claramente:

- Motivo do bloqueio.
- Prazo mínimo exigido.
- Primeira data e horário permitidos.
- Existência de avaliações pendentes.
- Orientações para regularização.

O cumprimento dos prazos não garante o
deferimento automático da solicitação.

O atendimento permanece condicionado à
disponibilidade operacional do DVTI.

### 4. Tratamento de demandas excepcionais

Proposta sujeita à aprovação da gestão.

- Permitir autorização excepcional apenas
  por perfil devidamente autorizado.
- Exigir justificativa obrigatória.
- Registrar o responsável pela autorização.
- Registrar data e hora.
- Manter histórico para auditoria.
- Impedir liberações automáticas pelo solicitante.

### 5. Configurações administrativas

- Permitir parametrização dos prazos.
- Permitir configuração do horário de expediente.
- Permitir gerenciamento do calendário operacional.
- Restringir alterações aos perfis autorizados.
- Registrar alterações para fins de auditoria.

### 6. Segurança e integridade

- Validar as regras na interface do sistema.
- Validar as regras no banco de dados Supabase.
- Impedir que as restrições sejam contornadas
  por acesso direto à API.
- Respeitar os perfis e permissões de acesso.
- Preservar o histórico dos registros.
- Garantir a integridade das informações.

### 7. Aplicação multiplataforma

Todos os requisitos deverão funcionar em:

- Sistema web para computadores.
- Aplicativo PWA para Android.
- Aplicativo PWA para iPhone.
- Portal do solicitante.
- Portal do motorista.
- Painel de gestão do DVTI.

### 8. Critérios para liberação operacional

- Validação do controle de quilometragem.
- Validação da avaliação obrigatória.
- Validação do bloqueio por avaliação pendente.
- Validação dos prazos da Cartilha DVTI.
- Validação dos horários de expediente.
- Validação dos feriados.
- Validação das permissões de acesso.
- Testes em computadores e celulares.
- Registro dos resultados no arquivo testes.md.
- Homologação pela gestão do DVTI.

Prioridade geral: ALTA
Classificação: REQUISITOS OBRIGATÓRIOS
Situação: PENDENTE DE IMPLEMENTAÇÃO E HOMOLOGAÇÃO

------

## REQUISITOS OBRIGATORIOS - LGPD

Data de inclusao: 16/12/2026
Prioridade: OBRIGATORIA
Abrangencia: TODOS OS MODULOS
Situacao: EM IMPLEMENTACAO

### 1. Fundamentacao

O DVTI Digital 2.0 devera observar as diretrizes
da Lei Federal nº 13.709/2018 - Lei Geral de
Protecao de Dados Pessoais (LGPD).

### 2. Principios de tratamento

- Finalidade.
- Adequacao.
- Necessidade.
- Livre acesso.
- Qualidade dos dados.
- Transparencia.
- Seguranca.
- Prevencao.
- Nao discriminacao.
- Responsabilizacao e prestacao de contas.

### 3. Requisitos tecnicos obrigatorios

- Privacidade desde a concepcao do sistema.
- Autenticacao individual.
- Controle de acesso por perfil e secretaria.
- Principio do menor privilegio.
- Protecao das tabelas por RLS.
- Validacao das permissoes no banco de dados.
- Comunicacao segura por HTTPS.
- Protecao das credenciais administrativas.
- Registro de operacoes para auditoria.
- Bloqueio de acessos nao autorizados.
- Protecao dos dados pessoais no PWA.
- Proibicao de armazenamento de dados pessoais
  no cache do Service Worker.
- Testes periodicos de isolamento de acesso.
- Procedimentos de backup e recuperacao.

### 4. Governanca e privacidade

- Definir finalidade e base legal do tratamento.
- Coletar somente os dados necessarios.
- Disponibilizar aviso de privacidade.
- Definir politica de retencao e descarte.
- Disponibilizar canal de atendimento aos titulares.
- Registrar as operacoes de tratamento.
- Definir procedimentos para incidentes.
- Avaliar fornecedores de tecnologia e hospedagem.
- Avaliar eventual transferencia internacional.
- Documentar responsabilidades institucionais.
- Avaliar a necessidade de relatorio de impacto.

### 5. Projeto-piloto

Durante os testes preliminares:

- Utilizar exclusivamente dados ficticios.
- Restringir a participacao aos usuarios autorizados.
- Nao publicar dados pessoais no repositorio.
- Nao publicar senhas ou chaves secretas.
- Revisar arquivos e historico do Git.
- Validar as permissoes do Supabase.
- Registrar os testes no arquivo testes.md.

### 6. Repositorio e hospedagem

A publicacao do codigo-fonte nao devera expor
dados pessoais, credenciais ou informacoes
institucionais de acesso restrito.

A hospedagem definitiva devera ser avaliada
e aprovada pelas areas municipais competentes.

### 7. Homologacao institucional

A utilizacao operacional de dados reais
dependera de autorizacao institucional e
validacao pelas areas competentes, incluindo:

- Tecnologia da Informacao.
- Encarregado de Protecao de Dados.
- Gestao do DVTI.

### 8. Criterios de aceitacao

- Validacao do isolamento entre perfis.
- Validacao das permissoes administrativas.
- Validacao da protecao de dados pessoais.
- Validacao dos mecanismos de auditoria.
- Validacao dos procedimentos de seguranca.
- Documentacao das medidas implementadas.
- Homologacao tecnica e institucional.

A implementacao destes requisitos nao implica
certificacao automatica de conformidade com
a LGPD.

---
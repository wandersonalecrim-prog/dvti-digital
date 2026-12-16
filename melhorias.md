# DVTI DIGITAL 2.0
## Registro Permanente de Melhorias

Prefeitura Municipal de Nova Lima
SEMAD | Divisão Municipal de Transportes

Data de criação: 14/12/2026
Última atualização: 14/12/2026
Documento de referência: PRD MASTER

---

## 1. Objetivo

Registrar todas as sugestões, necessidades de melhoria,
correções e aperfeiçoamentos identificados durante o
desenvolvimento e os testes do DVTI Digital.

Este documento deverá ser atualizado continuamente,
preservando o histórico de evolução do sistema.

## 2. Classificação de prioridades

- Crítica: impede o funcionamento ou compromete a segurança.
- Alta: necessária antes da implantação.
- Média: melhoria funcional ou operacional relevante.
- Baixa: melhoria visual, textual ou de usabilidade.

## 3. Situações possíveis

- Pendente
- Em desenvolvimento
- Em testes
- Concluída
- Adiada

---

## 4. Registro consolidado de melhorias

| Código | Módulo | Descrição | Prioridade | Situação |
|---|---|---|---|---|
| MEL-001 | Solicitações | Corrigir a contagem de solicitações após aplicação dos filtros. | Média | Pendente |
| MEL-002 | Interface | Ocultar mensagens temporárias de sucesso após 5 segundos. | Baixa | Pendente |
| MEL-003 | Solicitações | Corrigir a concordância entre singular e plural. | Baixa | Pendente |
| MEL-004 | Interface | Padronizar as mensagens de sucesso, aviso e erro. | Baixa | Pendente |
| MEL-005 | Autenticação | Personalizar o e-mail de recuperação de senha em português. | Média | Pendente |
| MEL-006 | Autenticação | Padronizar a identidade visual da página de redefinição de senha. | Baixa | Pendente |
| MEL-007 | Infraestrutura | Configurar o endereço definitivo do sistema antes da implantação. | Alta | Pendente |

---

## 5. Detalhamento das melhorias

### MEL-001 - Contagem de solicitações

Data de identificação: 14/12/2026
Arquivo: gestao-solicitacoes.html

Problema:
A mensagem verde continua apresentando o total geral
de solicitações, mesmo após a aplicação dos filtros.

Resultado esperado:
Apresentar a quantidade efetivamente encontrada
de acordo com os filtros selecionados.

### MEL-002 - Mensagens temporárias

Data de identificação: 14/12/2026

Problema:
A mensagem verde de confirmação permanece na tela
por tempo indeterminado.

Resultado esperado:
Ocultar mensagens temporárias de sucesso após
5 segundos, mantendo os avisos e erros relevantes
visíveis até a resolução ou dispensa pelo usuário.

### MEL-003 - Concordância textual

Data de identificação: 14/12/2026

Problema:
O sistema apresenta a expressão "1 registros".

Resultado esperado:
- Nenhum registro encontrado.
- 1 registro encontrado.
- 2 ou mais registros encontrados.

### MEL-004 - Padronização das notificações

Data de identificação: 14/12/2026

Resultado esperado:
- Verde: sucesso.
- Amarelo: aviso.
- Vermelho: erro.
- Azul ou cinza: informação.

As notificações deverão possuir texto explicativo,
sem depender exclusivamente da cor.

### MEL-005 - E-mail de recuperação

Data de identificação: 14/12/2026

Problema:
O e-mail de recuperação de senha é enviado em inglês.

Resultado esperado:
Personalizar o modelo de e-mail do Supabase
em português brasileiro, com identificação do
DVTI Digital e orientações de segurança.

### MEL-006 - Identidade visual

Data de identificação: 14/12/2026

Resultado esperado:
Padronizar a página de redefinição de senha
com a identidade visual da página de login,
incluindo logotipo, cores, fontes e notificações.

### MEL-007 - Endereço definitivo

Data de identificação: 14/12/2026

Situação atual:
O sistema utiliza um endereço temporário
do GitHub Codespaces.

Resultado esperado:
Definir hospedagem e endereço institucional,
configurar HTTPS e atualizar o Site URL e
Redirect URLs do Supabase.

---

## 6. Controle quantitativo

- Total de melhorias registradas: 7
- Pendentes: 7
- Em desenvolvimento: 0
- Em testes: 0
- Concluídas: 0
- Adiadas: 0

---

## 7. Regras de atualização

1. Toda nova melhoria deverá receber código sequencial.
2. Registrar a data de identificação.
3. Identificar o módulo e o arquivo, quando aplicável.
4. Descrever o problema e o resultado esperado.
5. Classificar a prioridade.
6. Atualizar a situação conforme o desenvolvimento.
7. Registrar a data de conclusão e o commit correspondente.
8. Não excluir melhorias concluídas.
9. Validar as correções antes de considerá-las concluídas.
10. Versionar as atualizações no GitHub.

---

## 8. Histórico de atualizações

### 14/12/2026 - Versão 1.0

- Criação do documento de melhorias.
- Registro inicial de sete melhorias.
- Definição da metodologia de acompanhamento.

---

DVTI DIGITAL 2.0
SEMAD | Divisão Municipal de Transportes
Prefeitura Municipal de Nova Lima
---

## Melhorias registradas em 15/12/2026

### Faixa interativa de resultados das solicitações

- Origem: sugestão da Coordenadoria de Transportes.
- Prioridade: média.
- Módulo: gestão de solicitações e programação.
- Arquivo: gestao-solicitacoes.html.
- Situação: implementada, em validação final.

### Funcionalidades implementadas

- Faixa verde clicável.
- Lista de solicitações inicialmente recolhida.
- Expansão e recolhimento mediante clique.
- Contagem baseada nos resultados filtrados.
- Tratamento de singular e plural na faixa verde.
- Preservação dos dados das solicitações e programações.

### Benefícios operacionais

- Interface mais organizada.
- Redução da poluição visual.
- Maior facilidade de navegação.
- Melhor experiência para gestores e programadores.

### Validações e ajustes pendentes

- Conferência final da contagem com filtros ativos.
- Correção do singular na mensagem abaixo da faixa.
- Validação em dispositivos móveis.
- Salvamento definitivo no GitHub.
---

## Melhorias registradas em 16/12/2026

### 1. Controle obrigatório de quilometragem

Prioridade: Alta
Situação: Pendente de implementação
Perfil: Motorista
Requisito: Obrigatório

- Exigir KM inicial em todas as viagens.
- Exigir KM final em todas as viagens.
- Bloquear o início da viagem sem KM inicial.
- Bloquear o encerramento sem KM final.
- Impedir KM final inferior ao KM inicial.
- Calcular automaticamente o KM percorrido.
- Integrar os registros à Parte Diária.
- Gerar histórico de quilometragem por veículo.
- Gerar relatórios por motorista e secretaria.
- Registrar data e hora dos lançamentos.

### 2. Avaliação obrigatória do atendimento

Prioridade: Alta
Situação: Pendente de implementação
Perfil: Solicitante
Requisito: Obrigatório

- Solicitar avaliação após cada atendimento concluído.
- Disponibilizar avaliação de 1 a 5 estrelas.
- Disponibilizar campo opcional para comentários.
- Bloquear novas solicitações enquanto houver
  avaliações pendentes.
- Informar ao usuário qual atendimento precisa
  ser avaliado.
- Liberar automaticamente novas solicitações
  após a realização das avaliações pendentes.
- Gerar indicadores de satisfação.
- Gerar relatórios por motorista, secretaria
  e período.

### 3. Validação automática dos prazos da Cartilha DVTI

Prioridade: Alta
Situação: Pendente de implementação
Perfil: Solicitante
Requisito: Obrigatório

#### Prazos mínimos

- Carros e motocicletas: 2 horas úteis.
- Vans: 3 dias úteis.
- Micro-ônibus: 5 dias úteis.
- Ônibus: 5 dias úteis.
- Embarques antes das 08h: solicitar até
  as 16h do dia útil anterior.
- Atendimentos após as 17h: antecedência
  mínima de 12 horas.
- Quando houver mais de um prazo aplicável,
  prevalecerá sempre o maior.
- Deslocamentos fora da região central:
  orientar maior antecedência possível.

#### Horário para envio de solicitações

- Segunda a sexta-feira, das 08h às 17h.
- Bloquear solicitações das 17h01 às 07h59.
- Bloquear solicitações aos sábados.
- Bloquear solicitações aos domingos.
- Bloquear solicitações nos feriados cadastrados.

#### Validações automáticas

- Calcular a antecedência da solicitação.
- Considerar o calendário de dias úteis.
- Considerar os feriados municipais,
  estaduais e nacionais cadastrados.
- Bloquear solicitações fora do prazo.
- Informar o motivo do bloqueio ao usuário.
- Informar a primeira data e horário permitidos.
- Impedir o envio de solicitações irregulares.
- Cumprir os prazos não garante o deferimento.
- O atendimento depende da disponibilidade
  operacional do DVTI.

#### Tratamento excepcional proposto

- Permitir autorização excepcional somente
  por perfil autorizado da gestão DVTI.
- Exigir justificativa obrigatória.
- Registrar o responsável pela autorização.
- Registrar data e horário da autorização.
- Manter histórico para fins de auditoria.

### 4. Requisitos técnicos gerais

- Aplicar as regras na versão web e no PWA.
- Validar as regras também no banco de dados.
- Impedir que as restrições sejam contornadas
  pela interface ou por acesso direto à API.
- Permitir parametrização dos prazos pela gestão.
- Manter histórico das alterações de parâmetros.
- Realizar testes antes da implantação.
- Registrar os resultados no arquivo testes.md.

---
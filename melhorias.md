# DVTI DIGITAL 2.0
## Registro Permanente de Melhorias

Prefeitura Municipal de Nova Lima
SEMAD | Divisão Municipal de Transportes

Data de criação: 14/12/2026
Última atualização: 17/12/2026
Versão: 2.0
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
| MEL-001 | Solicitações | Contagem após filtros | Média | Em testes |
| MEL-002 | Interface | Ocultar mensagens temporárias | Baixa | Pendente |
| MEL-003 | Solicitações | Concordância singular e plural | Baixa | Concluída |
| MEL-004 | Interface | Padronização de notificações | Baixa | Pendente |
| MEL-005 | Autenticação | E-mail de recuperação em português | Média | Adiada |
| MEL-006 | Autenticação | Identidade visual da redefinição | Baixa | Pendente |
| MEL-007 | Infraestrutura | Endereço permanente do piloto | Alta | Concluída |
| MEL-008 | Solicitações | Faixa interativa de resultados | Média | Em testes |
| MEL-009 | Operação | KM inicial e final obrigatórios | Alta | Pendente |
| MEL-010 | Solicitante | Avaliação obrigatória | Alta | Pendente |
| MEL-011 | Solicitações | Prazos e horários da Cartilha | Alta | Pendente |
| MEL-012 | Segurança | LGPD e privacidade | Crítica | Em desenvolvimento |
| MEL-013 | Frota | Capacidade e finalidade | Alta | Pendente |
| MEL-014 | Dashboard | Indicadores clicáveis | Alta | Pendente |
| MEL-015 | PWA | Botão de instalação | Média | Pendente |
| MEL-016 | PWA | Desempenho em celulares | Média | Pendente |
| MEL-017 | Segurança | Proteção off-line e após logout | Crítica | Em testes |
| MEL-018 | Autenticação | SMTP institucional | Alta | Adiada |
| MEL-019 | Interface | Login responsivo e logotipo | Média | Pendente |
| MEL-020 | Infraestrutura | Homologação e endereço institucional | Alta | Pendente |
| MEL-021 | Gestão | Cadastros administrativos | Alta | Pendente |
| MEL-022 | PWA | Validação móvel Android e iPhone | Alta | Em testes |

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

Situação em 16/12: em testes; contagem filtrada implementada na faixa interativa, pendente de validação final.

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

Situação em 16/12: em testes; faixa corrigida, mensagem inferior ainda pendente.

**17/12/2026:** Correção validada na versão web para zero, um e múltiplos registros.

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

Atualização de 16/12/2026: a edição do modelo exige SMTP personalizado no Supabase. Configurar SMTP institucional e testar envio e recuperação antes da produção (MEL-018).

### MEL-006 - Identidade visual

Data de identificação: 14/12/2026

Resultado esperado:
Padronizar a página de redefinição de senha
com a identidade visual da página de login,
incluindo logotipo, cores, fontes e notificações.

### MEL-007 - Endereço definitivo

Data de identificação: 14/12/2026

Situação atual:
Em 14/12/2026, o sistema utilizava um endereço temporário
do GitHub Codespaces.

Resultado esperado:
Hospedagem permanente do piloto configurada no GitHub Pages, com HTTPS e Site URL e Redirect URLs atualizados no Supabase. Acesso dos quatro perfis e recuperação de senha validados. Endereço institucional e autorização definitiva permanecem pendentes (MEL-020).

### MEL-008 - Faixa interativa de resultados das solicitações

- Origem: sugestão da Coordenadoria de Transportes.
- Prioridade: média.
- Módulo: gestão de solicitações e programação.
- Arquivo: gestao-solicitacoes.html.
- Situação: implementada, em validação final.

#### Funcionalidades implementadas

- Faixa verde clicável.
- Lista de solicitações inicialmente recolhida.
- Expansão e recolhimento mediante clique.
- Contagem baseada nos resultados filtrados.
- Tratamento de singular e plural na faixa verde.
- Preservação dos dados das solicitações e programações.

#### Benefícios operacionais

- Interface mais organizada.
- Redução da poluição visual.
- Maior facilidade de navegação.
- Melhor experiência para gestores e programadores.

#### Validações e ajustes pendentes

- Conferência final da contagem com filtros ativos.
- Correção do singular na mensagem abaixo da faixa.
- Validação em dispositivos móveis.
- Salvamento definitivo no GitHub.

### MEL-009 - Controle obrigatório de quilometragem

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

### MEL-010 - Avaliação obrigatória do atendimento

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

### MEL-011 - Validação automática dos prazos da Cartilha DVTI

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

#### Requisitos técnicos gerais (aplicáveis também a MEL-009 e MEL-010)

- Aplicar as regras na versão web e no PWA.
- Validar as regras também no banco de dados.
- Impedir que as restrições sejam contornadas
  pela interface ou por acesso direto à API.
- Permitir parametrização dos prazos pela gestão.
- Manter histórico das alterações de parâmetros.
- Realizar testes antes da implantação.
- Registrar os resultados no arquivo testes.md.

---

### MEL-012 - Proteção de dados pessoais e privacidade

Prioridade: Crítica (requisito obrigatório)
Classificacao: SEGURANCA INSTITUCIONAL
Situação: Em desenvolvimento
Abrangencia: TODOS OS MODULOS

#### 1. Objetivo

Adequar o DVTI Digital 2.0 as diretrizes da
Lei Geral de Protecao de Dados Pessoais
(Lei Federal nº 13.709/2018).

#### 2. Requisitos obrigatorios

- Adotar a privacidade desde a concepcao do sistema.
- Coletar somente os dados pessoais necessarios.
- Definir a finalidade e a base legal do tratamento.
- Disponibilizar aviso de privacidade.
- Restringir o acesso por perfil e secretaria.
- Garantir autenticacao individual dos usuarios.
- Impedir acessos e alteracoes nao autorizadas.
- Registrar operacoes administrativas para auditoria.
- Proteger credenciais e chaves de acesso.
- Utilizar conexoes seguras por HTTPS.
- Nao armazenar dados pessoais no cache do PWA.
- Evitar a coleta desnecessaria de dados sensiveis.
- Definir regras de retencao e descarte de dados.
- Estabelecer procedimentos de backup e recuperacao.
- Estabelecer procedimentos para incidentes de seguranca.
- Disponibilizar canal de atendimento aos titulares.
- Avaliar eventual transferencia internacional de dados.
- Revisar as permissoes periodicamente.

#### 3. Diretrizes para o projeto-piloto

- Utilizar dados ficticios nos testes preliminares.
- Restringir os testes aos participantes autorizados.
- Nao publicar dados pessoais no GitHub.
- Nao publicar senhas ou chaves administrativas.
- Verificar os arquivos e o historico antes da publicacao.
- Validar o isolamento entre os perfis de acesso.
- Registrar os resultados dos testes em testes.md.
- Utilizar dados reais somente apos autorizacao institucional.

#### 4. Homologacao institucional

A implantacao definitiva devera ser submetida a:

- Tecnologia da Informacao da Prefeitura.
- Encarregado de Protecao de Dados Pessoais.
- Gestao da Divisao Municipal de Transportes.
- Demais areas institucionais competentes.

#### 5. Entrega do projeto

A entrega do DVTI Digital 2.0 para a Prefeitura
devera contemplar:

- Codigo-fonte atualizado.
- Documentacao tecnica.
- Estrutura do banco de dados.
- Politicas de seguranca e acesso.
- Registro dos testes realizados.
- Manual de administracao do sistema.
- Documentacao das medidas de privacidade.
- Relacao de pendencias para homologacao.

#### 6. Criterio de conclusao

A conformidade com a LGPD devera ser validada
tecnica e institucionalmente antes da liberacao
definitiva para uso operacional.

### MEL-013 - Capacidade e finalidade dos veículos

Data: 16/12/2026
Prioridade: Alta
Situacao: Pendente de implementacao
Classificacao: Requisito obrigatorio do piloto

#### Capacidade padrao de passageiros

- Motocicleta: 0 passageiros.
- Carro: 4 passageiros.
- Doblo: 6 passageiros.
- Caminhonete: 4 passageiros.
- Van: 15 passageiros.
- Micro-onibus: 22 passageiros.
- Onibus: 43 passageiros.

A capacidade informada nao inclui o motorista.

#### Regras obrigatorias

- Motocicletas exclusivamente para transporte
  de documentos.
- Desabilitar o campo de passageiros quando
  selecionada a opcao motocicleta.
- Excluir o furgao das opcoes de solicitacao
  e dos novos cadastros.
- Limitar automaticamente a quantidade de
  passageiros conforme o tipo de veiculo.
- Sugerir tipos de veiculos compativeis com
  a quantidade de passageiros informada.
- Bloquear solicitacoes acima da capacidade.
- Bloquear programacoes incompativeis.
- Permitir o cadastro da capacidade individual
  de cada veiculo, respeitando sua lotacao legal.
- Em caso de lotacao individual inferior ao padrao,
  prevalece o limite individual.
- Preservar historico de registros antigos de furgao,
  sem permitir novas solicitacoes ou novos cadastros.
- Considerar a capacidade individual na
  programacao dos atendimentos.
- Validar as regras na interface e no banco.
- Registrar alteracoes na auditoria.
- Permitir configuracao pelo administrador.

#### Modulos envolvidos

- Cadastro de veiculos.
- Configuracoes.
- Portal do solicitante.
- Gestao de solicitacoes.
- Programacao de atendimentos.
- Portal do motorista.
- Relatorios e auditoria.

#### Previsao de implementacao

Fase 2 - Cadastros Administrativos.
Fase 3 - Operacao dos Transportes.

### MEL-014 - Indicadores interativos do Dashboard

Data: 16/12/2026
Prioridade: Alta
Situacao: Pendente de implementacao

Transformar os indicadores operacionais em atalhos
interativos para os respectivos modulos do sistema.

#### Funcionalidades obrigatorias

- Solicitacoes: abrir a listagem geral de solicitacoes.
- Aguardando analise: abrir as solicitacoes pendentes,
  com filtro aplicado automaticamente.
- Veiculos disponiveis: abrir o modulo de veiculos,
  exibindo somente os ativos e disponiveis.
- Motoristas cadastrados: abrir o modulo de motoristas.

#### Requisitos adicionais

- Tornar toda a area do cartao clicavel.
- Indicar visualmente que o cartao e interativo.
- Manter compatibilidade com computadores e celulares.
- Permitir navegacao por teclado.
- Respeitar as permissoes de cada perfil de acesso.
- Aplicar automaticamente os filtros correspondentes.
- Estender a funcionalidade aos futuros indicadores.

#### Beneficios

- Reducao da quantidade de cliques.
- Agilidade na operacao.
- Facilidade de navegacao.
- Integracao entre o Dashboard e os modulos.

Implementar durante o desenvolvimento das interfaces
administrativas, sem comprometer a conclusao da Fase 1.

### MEL-015 - Botão de instalação do PWA
Data: 16/12/2026 | Prioridade: Média | Situação: Pendente

- Incluir ação de instalação na tela de login quando suportada pelo navegador.
- No iPhone e em navegadores sem instalação programática, exibir instruções apropriadas.
- Não mostrar confirmação de instalação sem evidência; ocultar ou adaptar o botão quando instalado.

### MEL-016 - Desempenho em celulares
Data: 16/12/2026 | Prioridade: Média | Situação: Pendente

- Usuário relatou demora na instalação Android; causa ainda não determinada.
- Medir instalação, primeira abertura e reabertura em diferentes dispositivos e redes.
- Otimizar arquivos estáticos e carregamento sem armazenar dados pessoais ou enfraquecer a segurança.

### MEL-017 - Segurança off-line e após encerramento de sessão
Data: 16/12/2026 | Prioridade: Crítica | Situação: Em testes

- Durante teste Android foi observada exibição off-line de painel anteriormente carregado. Origem ainda não comprovada.
- Investigar cache HTTP, service worker, restauração de páginas e estado da sessão.
- Não armazenar dados pessoais, respostas autenticadas ou credenciais indevidamente em cache.
- Validar comportamento sem rede, após logout, retorno pelo histórico e reabertura do aplicativo; limpar estado sensível e exigir autenticação válida para acesso protegido.
- Registrar evidências em testes.md. Tratar como bloqueador da conclusão da segurança do piloto até validação.

### MEL-018 - SMTP institucional
Data: 16/12/2026 | Prioridade: Alta | Situação: Adiada para implantação definitiva

- Configurar provedor de e-mail autorizado pela Prefeitura no Supabase.
- Validar remetente, entrega, recuperação de senha e modelo em português (MEL-005).
- Proteger credenciais e não publicar segredos no repositório.
- Recuperação de senha padrão foi validada no piloto; SMTP personalizado permanece pendente.

### MEL-019 - Login responsivo e logotipo
Data: 16/12/2026 | Prioridade: Média | Situação: Pendente

- Verificar possível recorte do logotipo na tela de login; distinguir efeito de rolagem de falha de layout.
- Validar diferentes tamanhos de tela e orientação, sem prejudicar campos e botões.

### MEL-020 - Homologação e endereço institucional
Data: 16/12/2026 | Prioridade: Alta | Situação: Pendente

- Endereço permanente atual do piloto: https://wandersonalecrim-prog.github.io/dvti-digital/.
- Submeter hospedagem, domínio definitivo, segurança e publicação do código à autorização institucional.
- Manter dados fictícios no piloto até autorização; não publicar dados pessoais ou segredos no GitHub.
- Validar novamente HTTPS, redirecionamentos e recuperação de senha se houver mudança de endereço.

### MEL-021 - Cadastros administrativos
Data: 16/12/2026 | Prioridade: Alta | Situação: Pendente

- Fase 2: priorizar usuários e pontos focais, configurações, veículos e motoristas.
- Integrar permissões, validações no banco e auditoria; aplicar regras de capacidade (MEL-013).
- Desenvolver demais módulos operacionais nas fases correspondentes: Parte Diária, quilometragem, abastecimento, manutenção, relatórios e auditoria.
- Ativar atalhos do Dashboard conforme os módulos forem disponibilizados (MEL-014).

### MEL-022 - Validação móvel Android e iPhone
Data: 16/12/2026 | Prioridade: Alta | Situação: Em testes

- Android: usuário confirmou criação do ícone e acesso; verificar abertura independente sem barra do navegador, desempenho e navegação.
- iPhone: instalação pelo Safari e testes de login, navegação e reabertura ainda pendentes.
- Registrar evidências por dispositivo e perfil em testes.md; não considerar teste não executado como aprovado.
- Salvar documentação final no GitHub após revisão.

---

## 6. Controle quantitativo

- Total de melhorias registradas: 22
- Pendente: 13
- Em desenvolvimento: 1
- Em testes: 4
- Concluída: 2
- Adiada: 2

A conclusão de MEL-007 refere-se apenas à hospedagem do piloto; a homologação institucional permanece em MEL-020. Commit de conclusão não conferido nesta revisão.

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

### 15/12/2026

- Faixa interativa implementada e em validação final.

### 16/12/2026 - Versão 2.0

- Consolidação das melhorias existentes e novas necessidades dos testes móveis.
- Atualização do estado da hospedagem do piloto e dependência do SMTP institucional.
- Inclusão dos atalhos do Dashboard, capacidades da frota e demais requisitos operacionais.
- Numeração sequencial e atualização do controle quantitativo.
- Situações atribuídas com base nos registros e confirmações disponíveis; commits pendentes de conferência.

---

DVTI DIGITAL 2.0
SEMAD | Divisão Municipal de Transportes
Prefeitura Municipal de Nova Lima


### Complemento MEL-014 - Navegacao direta
- Ocultar indicadores ao abrir a listagem.
- Aplicar filtro automaticamente.
- Disponibilizar botao Voltar.
- Preservar o layout institucional.
- Executar apos os testes operacionais.


### Edicao e exclusao de registros em todos os modulos
- Permitir editar todos os campos editaveis.
- Permitir limpar campos opcionais.
- Disponibilizar botoes Editar e Excluir.
- Exigir confirmacao de exclusao.
- Respeitar permissoes de acesso.
- Registrar alteracoes na auditoria.
- Preservar historico de registros vinculados.
- Utilizar inativacao quando necessario.


### Controle e alerta de vencimento da CNH
- Alertas automaticos com 60, 30 e 15 dias de antecedencia.
- Indicadores por cores no cadastro de motoristas.
- Alertas no painel de gestao.
- Notificar administrador, programador e motorista.
- Bloquear programacao de motorista com CNH vencida.
- Liberar apos atualizacao e validacao documental.
- Prioridade: alta.

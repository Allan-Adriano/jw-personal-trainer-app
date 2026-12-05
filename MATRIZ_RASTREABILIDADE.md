# Matriz de Rastreabilidade — Grupo 08
## JW Personal Trainer App — APS 2026.2

| Caso de Uso | Regra de Negócio | Classe/Método | Teste Automatizado | Evidência de Demonstração |
|-------------|-----------------|---------------|-------------------|--------------------------|
| UC01 — Autenticação | RN: Login com email e senha válidos | `AuthService.login()` | `AuthServiceTest.deveRetornarUsuarioQuandoLoginCorreto()` | Usuário retornado com sucesso |
| UC01 — Autenticação | RN: Senha incorreta rejeitada | `AuthService.login()` | `AuthServiceTest.deveRetornarErroQuandoSenhaIncorreta()` | Exceção com "Senha incorreta." |
| UC01 — Autenticação | RN: Usuário inexistente rejeitado | `AuthService.login()` | `AuthServiceTest.deveRetornarErroQuandoUsuarioNaoEncontrado()` | Exceção com "Usuário não encontrado." |
| UC01 — Cadastro | RN: Email não pode ser duplicado | `AuthService.cadastrar()` | `AuthServiceTest.deveImpedirCadastroComEmailDuplicado()` | Exceção com "Email já cadastrado." |
| UC01 — Autorização | RN: Perfil incorreto negado | `AuthService.verificarPermissao()` | `AuthServiceTest.deveNegarAcessoQuandoPerfilIncorreto()` | Exceção com "Acesso negado" |
| UC02 — Agendamento | RN01: Apenas alunos agendam | `AppointmentService.agendar()` | `AppointmentServiceTest.deveImpedirAlunoDeConfirmarSessao()` | Exceção com "Apenas o personal" |
| UC02 — Agendamento | RN02: Impedir conflito de horários | `AppointmentService.agendar()` | `AppointmentServiceTest.deveImpedirConflitoDeHorarios()` | Exceção com "Conflito de horário" |
| UC02 — Agendamento | RN02: Limite exato sem conflito | `AppointmentService.agendar()` | `AppointmentServiceTest.devePermitirAgendamentoNoLimiteExato()` | Agendamento criado com sucesso |
| UC02 — Confirmação | RN03: Impedir confirmação duplicada | `AppointmentService.confirmar()` | `AppointmentServiceTest.deveImpedirConfirmacaoDuplicada()` | Exceção com "já foi confirmado" |
| UC02 — Cancelamento | RN04: Política substituível Strategy | `AppointmentService.cancelar()` | `AppointmentServiceTest.deveCancelarAgendamentoComSucesso()` | Status CANCELADO no banco |
| UC02 — Cancelamento | RN04: Não cancela sessão realizada | `AppointmentService.cancelar()` | `AppointmentServiceTest.deveImpedirCancelamentoDeSessionJaRealizada()` | Exceção com "já realizada" |
| UC03 — Sessão | RN06: Sem registro duplicado | `SessionService.registrarRealizada()` | — | Exceção "já foi registrada" |
| UC03 — Ausência | RN07: Registrar ausência do aluno | `SessionService.registrarAusencia()` | — | Status AUSENCIA no banco |
| UC03 — Transação | RN: Consistência entre agenda e sessão | `SessionService.registrarRealizada()` | — | Rollback em caso de falha |
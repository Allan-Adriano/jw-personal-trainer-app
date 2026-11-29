# JW Personal Trainer App

Mobile app for workout management and student tracking.

## 📋 Sobre o Projeto
Aplicativo mobile voltado para organização e acompanhamento 
de treinos focados em saúde, hipertrofia e emagrecimento, 
desenvolvido para a JW Personal Trainer.

## 🎓 Informações Acadêmicas

| Campo | Detalhe |
|-------|---------|
| Instituição | UFPB — Campus IV |
| Curso | Licenciatura em Ciência da Computação|
| Disciplina | Análise e Projetos de Sistemas |
| Professor | Dr. Dorgival Netto |
| Período | 2026.2 |
| Grupo | 08 |

---

## 🤝 Colaboradores

| Nome | Email | User |
|------|-------|------|
| Allan Adriano Do Nascimento | allan.adriano@dcx.ufpb.br | [@Allan-Adriano](https://github.com/Allan-Adriano) |
| Dyego Luis Mendonça de Lima | dyegoid123@gmail.com | [@Dyego27](https://github.com/Dyego27) |
| Jonnatas N. Da Conceição | jonnatas.nogueira@dcx.ufpb.br | [@jonattas24](https://github.com/jonattas24) |

### Desafio do Grupo 08

Implementar agendamento de atendimentos, disponibilidade do profissional e
acompanhamento das sessões. Impedir conflito de horários e distinguir
cancelamento, realização e ausência. Variar uma política de cancelamento ou
reagendamento. Garantir consistência entre agenda e sessão.

---

## ✅ Escopo Implementado

### Casos de Uso

| # | Caso de Uso | Descrição |
|---|-------------|-----------|
| UC01 | Autenticação | Login de Personal e Aluno com permissões distintas |
| UC02 | Agendamento | Aluno agenda sessão com verificação de conflito |
| UC03 | Registro de Sessão | Personal registra sessão como realizada, cancelada ou ausência |
| UC04 | Gestão de Disponibilidade | Personal gerencia seus horários disponíveis |

### Regras de Negócio

| # | Regra | Onde |
|---|-------|------|
| RN01 | Apenas alunos podem agendar sessões | AppointmentService |
| RN02 | Impedir conflito de horários | AppointmentService |
| RN03 | Impedir confirmação duplicada | AppointmentService |
| RN04 | Política de cancelamento substituível | AppointmentService + Strategy |
| RN05 | Reagendamento com verificação de conflito | AppointmentService |
| RN06 | Registro de sessão sem duplicação | SessionService |
| RN07 | Registro de ausência do aluno | SessionService |

## 📂 Origem dos Requisitos

Este projeto é baseado no trabalho desenvolvido na disciplina de
Modelagem de Dados (2026.1).

| Documento | Link |
|-----------|------|
| Documentação de Requisitos | [Notion — Projeto de Modelagem de Dados](https://app.notion.com/p/Documenta-o-de-Requisitos-31292f5ff6848070a542df1e4a7625cc?source=copy_link)|

### O que foi revisado e adaptado
- Os requisitos funcionais foram mantidos como base
- O escopo foi adaptado para focar no desafio do Grupo 08:
  agendamento de sessões, controle de disponibilidade e
  acompanhamento das sessões
- Foram adicionadas regras de negócio específicas de APS:
  conflito de horários, confirmação duplicada e política de cancelamento

### Perfis e Permissões

| Perfil | Permissões |
|--------|------------|
| Personal | Confirmar sessão, registrar realização/ausência, cancelar |
| Aluno | Agendar sessão, cancelar própria sessão, visualizar histórico |

---

## 🏗️ Arquitetura

O projeto segue arquitetura em camadas MVC:

```
Controller → Service → Repository → Database
```

### Organização dos Pacotes

```
src/main/java/com/jwpersonal/
├── controller/     # Recebe requisições e devolve respostas
├── service/        # Regras de negócio e casos de uso
├── repository/     # Contratos de persistência
│   └── impl/       # Implementações PostgreSQL
├── model/          # Entidades do domínio
├── factory/        # Padrão Factory Method
├── strategy/       # Padrão Strategy
├── observer/       # Padrão Observer
└── database/       # Conexão Singleton
```

---

## 🎨 Padrões de Projeto GoF

| Padrão | Categoria | Problema | Solução | Onde |
|--------|-----------|----------|---------|------|
| Singleton | Criacional | Múltiplas conexões com o banco | Garante uma única instância | DatabaseConnection |
| Factory Method | Criacional | Acoplamento na criação de repositórios | Delega criação para subclasses | DAOFactory / PostgresDAOFactory |
| Strategy | Comportamental | Política de cancelamento variável | Algoritmo substituível em tempo de execução | CancelamentoSimples / CancelamentoComPrazo |
| Observer | Comportamental | Notificar aluno e personal sobre eventos | Desacopla emissor dos receptores | SessaoEventPublisher |

---

## 🗄️ Persistência

- Banco de dados: **PostgreSQL**
- Executado via **Docker**
- Tabelas criadas automaticamente ao iniciar o sistema

### Como subir o banco

```bash
docker-compose up -d
```

### Tabelas

| Tabela | Descrição |
|--------|-----------|
| users | Usuários (personal e alunos) |
| appointments | Agendamentos de sessões |
| sessions | Registro de execução das sessões |

---

## 🧪 Testes

Utilizamos **JUnit 5** com mínimo de 6 cenários automatizados.

### Como executar

```bash
mvn test
```

### Cenários cobertos

| Teste | Regra |
|-------|-------|
| Login com credenciais corretas | Autenticação |
| Senha incorreta → erro | RN autenticação |
| Usuário não encontrado → erro | RN autenticação |
| Email duplicado → erro | RN cadastro |
| Perfil incorreto → acesso negado | Autorização |
| Agendar sessão com sucesso | UC02 |
| Conflito de horários → erro | RN02 |
| Confirmação duplicada → erro | RN03 |
| Cancelamento com sucesso | RN04 |
| Aluno não pode confirmar → erro | Autorização |

---

## 🚀 Stack

| Camada | Tecnologia |
|--------|------------|
| Frontend | React Native (Android) |
| Backend | Java SE 17 |
| Banco de Dados | PostgreSQL 16 |
| Infraestrutura | Docker |
| Build | Maven |
| Testes | JUnit 5 |

---

## ⚙️ Como executar

```bash
# 1. Subir o banco de dados
docker-compose up -d

# 2. Compilar o projeto
mvn compile

# 3. Executar os testes
mvn test

# 4. Rodar o sistema
mvn exec:java -Dexec.mainClass="com.jwpersonal.Main"
```

## 📌 Status

✅ Em desenvolvimento — Entrega final: 01/12/2026

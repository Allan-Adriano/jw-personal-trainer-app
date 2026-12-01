package com.jwpersonal.service;

import com.jwpersonal.database.DatabaseConnection;
import com.jwpersonal.model.*;
import com.jwpersonal.repository.IAppointmentRepository;
import com.jwpersonal.repository.ISessionRepository;

import java.sql.Connection;
import java.sql.SQLException;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public class SessionService {
    private final ISessionRepository sessionRepository;
    private final IAppointmentRepository appointmentRepository;

    public SessionService(ISessionRepository sessionRepository,
                          IAppointmentRepository appointmentRepository) {
        this.sessionRepository = sessionRepository;
        this.appointmentRepository = appointmentRepository;
    }

    // RN06 — Registrar sessão como realizada
    public Session registrarRealizada(int appointmentId, User personal, String observacoes) {

        if (!personal.getRole().equals("personal")) {
            throw new RuntimeException("Apenas o personal pode registrar sessões.");
        }

        Appointment appointment = buscarAppointmentOuErro(appointmentId);

        // Verifica se já existe sessão registrada — evita duplicação
        Optional<Session> sessaoExistente = sessionRepository.buscarPorAgendamento(appointmentId);
        if (sessaoExistente.isPresent() && sessaoExistente.get().isRegistrada()) {
            throw new RuntimeException("Sessão já foi registrada anteriormente.");
        }
        Connection conn = null;
        try {
            conn = DatabaseConnection.getInstance().getConnection();
            conn.setAutoCommit(false); // inicia transação

            Session session = new Session(appointmentId);
            session.setStatus(SessionStatus.REALIZADA);
            session.setObservacoes(observacoes);
            session.setConcluidoEm(LocalDateTime.now());
            session.setRegistrada(true);

            // Atualiza o agendamento
            appointment.setStatus(AppointmentStatus.REALIZADO);
            appointmentRepository.atualizar(appointment);

            // Salva a sessão
            sessionRepository.salvar(session);

            conn.commit(); // confirma tudo
            return session;

        } catch (Exception e) {

            // Se qualquer coisa falhar, desfaz tudo
            if (conn != null) {
                try {
                    conn.rollback();
                } catch (SQLException ex) {
                    throw new RuntimeException("Erro ao desfazer transação: " + ex.getMessage());
                }
            }
            throw new RuntimeException("Erro ao registrar sessão: " + e.getMessage());

        } finally {

            if (conn != null) {
                try {
                    conn.setAutoCommit(true); // restaura comportamento padrão
                } catch (SQLException e) {
                    throw new RuntimeException("Erro ao restaurar conexão: " + e.getMessage());
                }
            }
        }
    }

    // RN07 — Registrar ausência do aluno
    public Session registrarAusencia(int appointmentId, User personal) {

        if (!personal.getRole().equals("personal")) {
            throw new RuntimeException("Apenas o personal pode registrar ausência.");
        }

        Appointment appointment = buscarAppointmentOuErro(appointmentId);

        Optional<Session> sessaoExistente = sessionRepository.buscarPorAgendamento(appointmentId);
        if (sessaoExistente.isPresent() && sessaoExistente.get().isRegistrada()) {
            throw new RuntimeException("Sessão já foi registrada anteriormente.");
        }

        Session session = new Session(appointmentId);
        session.setStatus(SessionStatus.AUSENCIA);
        session.setRegistrada(true);

        appointment.setStatus(AppointmentStatus.AUSENCIA);
        appointmentRepository.atualizar(appointment);

        sessionRepository.salvar(session);
        return session;
    }

    public List<Session> listarPorAluno(int alunoId) {
        return sessionRepository.listarPorAluno(alunoId);
    }

    private Appointment buscarAppointmentOuErro(int appointmentId) {
        Optional<Appointment> appointment = appointmentRepository.buscarPorId(appointmentId);
        if (appointment.isEmpty()) {
            throw new RuntimeException("Agendamento não encontrado.");
        }
        return appointment.get();
    }
}

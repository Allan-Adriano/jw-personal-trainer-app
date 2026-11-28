package com.jwpersonal.controller;

import com.jwpersonal.model.Session;
import com.jwpersonal.model.User;
import com.jwpersonal.service.SessionService;

import java.util.List;

public class SessionController {

    private final SessionService sessionService;

    public SessionController(SessionService sessionService) {

        this.sessionService = sessionService;
    }

    public Session registrarRealizada(int appointmentId,
                                      User personal, String observacoes) {

        return sessionService.registrarRealizada(appointmentId, personal, observacoes);

    }

    public Session registrarAusencia(int appointmentId, User personal) {

        return sessionService.registrarAusencia(appointmentId, personal);
    }

    public List<Session> listarPorAluno(int alunoId) {

        return sessionService.listarPorAluno(alunoId);
    }
}

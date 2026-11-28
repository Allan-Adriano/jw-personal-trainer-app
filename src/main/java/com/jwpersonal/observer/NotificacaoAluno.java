package com.jwpersonal.observer;

import com.jwpersonal.model.Appointment;

public class NotificacaoAluno implements SessaoObserver{

    @Override
    public void notificar(Appointment appointment, String mensagem) {
        System.out.println("[Notificação Aluno] Agendamento #" + appointment.getId() +
                ": " + mensagem );
    }
}

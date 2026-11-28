package com.jwpersonal.observer;

import com.jwpersonal.model.Appointment;

public class NotificacaoPersonal implements SessaoObserver{

    @Override
    public void notificar(Appointment appointment, String mensagem) {
        System.out.println("[Notificação Personal] Agendamento #"
        + appointment.getId() + ": " + mensagem);
    }
}

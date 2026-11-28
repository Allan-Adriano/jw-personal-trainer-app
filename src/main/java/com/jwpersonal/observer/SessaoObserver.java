package com.jwpersonal.observer;

import com.jwpersonal.model.Appointment;

public interface SessaoObserver {

    void notificar(Appointment appointment, String mensagem);
}

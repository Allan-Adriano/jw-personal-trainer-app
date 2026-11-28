package com.jwpersonal.observer;


import com.jwpersonal.model.Appointment;

import java.util.ArrayList;
import java.util.List;

//Responsável por gerênciar observers
public class SessaoEventPublisher {

    private final List<SessaoObserver> observers = new ArrayList<>();

    public void adicionarObserver(SessaoObserver observer){
        observers.add(observer);
    }

    public void removerObserver(SessaoObserver observer){
        observers.remove(observer);
    }

    public void notificarTodos(Appointment appointment, String mensagem){
        for(SessaoObserver observer : observers){
            observer.notificar(appointment, mensagem);
        }
    }
}

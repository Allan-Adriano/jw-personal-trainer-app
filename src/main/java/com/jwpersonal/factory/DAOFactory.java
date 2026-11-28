package com.jwpersonal.factory;

import com.jwpersonal.repository.IAppointmentRepository;
import com.jwpersonal.repository.ISessionRepository;
import com.jwpersonal.repository.IUserRepository;

public abstract class DAOFactory {

    //Factory para cada subclasse decide qual implementação criar
    public abstract IUserRepository createUserRepository();
    public abstract IAppointmentRepository createAppointmentRepository();
    public abstract ISessionRepository createSessionRepository();

    // Retorna a factory concreta — único ponto de criação
    public static DAOFactory getInstance() {
        return new PostgresDAOFactory();
    }
}

package com.jwpersonal.factory;

import com.jwpersonal.repository.IAppointmentRepository;
import com.jwpersonal.repository.ISessionRepository;
import com.jwpersonal.repository.IUserRepository;
import com.jwpersonal.repository.impl.AppointmentRepositoryImpl;
import com.jwpersonal.repository.impl.SessionRepositoryImpl;
import com.jwpersonal.repository.impl.UserRepositoryImpl;

public class PostgresDAOFactory extends DAOFactory{

    @Override
    public IUserRepository createUserRepository() {
        return new UserRepositoryImpl();
    }

    @Override
    public IAppointmentRepository createAppointmentRepository() {
        return new AppointmentRepositoryImpl();
    }

    @Override
    public ISessionRepository createSessionRepository() {
        return new SessionRepositoryImpl();
    }
}

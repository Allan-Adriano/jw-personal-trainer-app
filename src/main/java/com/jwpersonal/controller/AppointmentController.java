package com.jwpersonal.controller;

import com.jwpersonal.model.Appointment;
import com.jwpersonal.model.User;
import com.jwpersonal.service.AppointmentService;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

public class AppointmentController {

    private final AppointmentService appointmentService;

    public AppointmentController(AppointmentService appointmentService) {
        this.appointmentService = appointmentService;
    }

    public Appointment agendar(User aluno, int personalId, String data,
                               String horaInicio, String horaFim){
        return appointmentService.agendar(
                aluno,
                personalId,
                LocalDate.parse(data),
                LocalTime.parse(horaInicio),
                LocalTime.parse(horaFim));
    }
    public void confirmar ( int appointmentId, User personal){
        appointmentService.confirmar(appointmentId, personal);
    }
    public void cancelar(int appointmentId, User usuario, String motivo) {
        appointmentService.cancelar(appointmentId, usuario, motivo);
    }

    public void reagendar(int appointmentId, User usuario, String novaData,
                          String novaHoraInicio, String novaHoraFim) {
        appointmentService.reagendar(
                appointmentId,
                usuario,
                LocalDate.parse(novaData),
                LocalTime.parse(novaHoraInicio),
                LocalTime.parse(novaHoraFim));
    }

    public List<Appointment> listarPorAluno(int alunoId) {
        return appointmentService.listarPorAluno(alunoId);
    }

    public List<Appointment> listarPorPersonal(int personalId) {
        return appointmentService.listarPorPersonal(personalId);
    }
}

package com.jwpersonal.controller;

import com.jwpersonal.model.User;
import com.jwpersonal.service.AuthService;

public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {

        this.authService = authService;
    }

    public User login(String email, String senha) {

        return authService.login(email, senha);

    }

    public void cadastrar(String nome, String email,
                          String senha, String role) {

        User user = new User(nome, email, senha, role);
        authService.cadastrar(user);

    }

}

package com.dummy.api.controller;// match your actual package in *Application.java

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = "http://localhost:5173") // allows your Vite React UI to call port 8080
public class WelcomeController {

    @GetMapping("/")
    public String welcome() {
        return "welcome to dummy";
    }
} 
    


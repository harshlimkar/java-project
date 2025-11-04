package com.chatapp;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class WebController {

    @GetMapping("/")
    public String index() {
        return "forward:/home.html";
    }
    
    @GetMapping("/chat")
    public String chat() {
        return "forward:/home.html";
    }
}
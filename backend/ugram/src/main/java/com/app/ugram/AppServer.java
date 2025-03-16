package com.app.ugram;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.ApplicationContext;

@SpringBootApplication
public class AppServer {
    public static void main(String[] args) {
        ApplicationContext context = SpringApplication.run(AppServer.class, args);
        AppServer appServer = context.getBean(AppServer.class);
    }
}

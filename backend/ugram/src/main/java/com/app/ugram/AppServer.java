package com.app.ugram;

import com.app.ugram.domain.publication.PublicationRepository;
import com.app.ugram.domain.user.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.ApplicationContext;

@SpringBootApplication
public class AppServer {
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private PublicationRepository publicationRepository;

    public static void main(String[] args) {
        ApplicationContext context = SpringApplication.run(AppServer.class, args);
        AppServer appServer = context.getBean(AppServer.class);
        AppConfig appConfig = context.getBean(AppConfig.class);
        // clears old database data
        appServer.publicationRepository.deleteAll();
        appServer.userRepository.deleteAll();
        System.out.println(" @@@@@@@@@@@@@@@@@@@@@@@@@@@ Server started");
        System.out.println(" @@@@@@@@@@@@@@@@@@@@@@@@@@@" + appConfig.googleClientId());
        System.out.println(" @@@@@@@@@@@@@@@@@@@@@@@@@@@" + appConfig.googleRedirectUri());
        System.out.println(" @@@@@@@@@@@@@@@@@@@@@@@@@@@" + appConfig.googleClientSecret());
    }
}

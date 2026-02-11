package com.cdac.esaadhya;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.event.EventListener;
import org.springframework.boot.context.event.ApplicationReadyEvent;

@SpringBootApplication
public class ESaadhyaBackendApplication {

    private static final Logger log =
            LoggerFactory.getLogger(ESaadhyaBackendApplication.class);

    public static void main(String[] args) {
        SpringApplication.run(ESaadhyaBackendApplication.class, args);
    }

    @EventListener(ApplicationReadyEvent.class)
    public void onApplicationReady() {
        log.info("=================================================");
        log.info("e-Saadhya Backend started successfully");
        log.info("Application Name : e-Saadhya-Backend");
        log.info("Server Port      : {}", getServerPort());
        log.info("=================================================");
    }

    private String getServerPort() {
        return System.getProperty("server.port", "8081");
    }
}

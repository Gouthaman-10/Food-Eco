package com.foodexpress;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;

/**
 * FoodExpress — Spring Boot 3.2.5 + Java 21
 * @EnableAsync makes all @Async email calls truly non-blocking.
 */
@SpringBootApplication
@EnableAsync
public class FoodExpressApplication {
    public static void main(String[] args) {
        SpringApplication.run(FoodExpressApplication.class, args);
    }
}

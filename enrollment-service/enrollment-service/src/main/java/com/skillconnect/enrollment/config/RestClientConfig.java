package com.skillconnect.enrollment.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestClient;

@Configuration
public class RestClientConfig {

    @Bean
    public RestClient courseRestClient(
            @Value("${course.service.url}") String courseServiceUrl) {

        return RestClient.builder()
                .baseUrl(courseServiceUrl)
                .build();
    }
}
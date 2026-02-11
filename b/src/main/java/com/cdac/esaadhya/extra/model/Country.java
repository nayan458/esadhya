package com.cdac.esaadhya.extra.model;

import java.util.List;

import org.springframework.data.mongodb.core.mapping.Document;

import lombok.Data;

@Data
@Document(collection = "m_country")
public class Country {
    private String country;
    private List<State> states;

    @Data
    public static class State {
        private String state;
        private List<String> districts;
    }
}

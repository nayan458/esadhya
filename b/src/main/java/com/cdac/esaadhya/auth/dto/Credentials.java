package com.cdac.esaadhya.auth.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class Credentials {

    private String username;
    private String password;

}

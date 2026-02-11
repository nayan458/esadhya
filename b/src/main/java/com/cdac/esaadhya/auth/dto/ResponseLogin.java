package com.cdac.esaadhya.auth.dto;

import java.util.List;
import com.cdac.esaadhya.modules.model.Module;

import lombok.Builder;
import lombok.Data;


@Data
@Builder
public class ResponseLogin {

    String token;

    List<Module> modules;   

}

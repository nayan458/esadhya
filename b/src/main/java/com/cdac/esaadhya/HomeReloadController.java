package com.cdac.esaadhya;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
public class HomeReloadController {

	@RequestMapping({ "/{path:[^\\.]*}", "/**/{path:[^\\.]*}" })
	public String redirect() {
		return "forward:/";
	}
}

package com.cdac.esaadhya.extra.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

//import com.cdac.esaadhya.login.service.LoginService;
import com.cdac.esaadhya.user_registration.model.User;

@RestController
@RequestMapping("/api/home")
@CrossOrigin
public class HomeController {
	
//	@Autowired
//	private LoginService userservice;
//	
//	@GetMapping("/user")
//	public List<User> getUser() {
//		System.out.println("getting user");
//		return userservice.getUsers();
//	}
}

package com.cdac.esaadhya.mdps.service;

import com.cdac.esaadhya.mdps.entity.ChildRegistration;
import com.cdac.esaadhya.mdps.repository.ChildRegistrationRepositoryMdps;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ChildRegistrationServiceMDPS {

    @Autowired
    private ChildRegistrationRepositoryMdps repository;

    public List<ChildRegistration> getAllChildren() {
        return repository.findAll();
    }

    public ChildRegistration registerChild(ChildRegistration child) {
        return repository.save(child);
    }

    public ChildRegistration getChildByFullname(String fullname) {
        return repository.findByFullname(fullname)
                .orElseThrow(() -> new RuntimeException("Child not found with name: " + fullname));
    }
}

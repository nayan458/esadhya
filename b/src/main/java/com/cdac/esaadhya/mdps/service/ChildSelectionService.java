package com.cdac.esaadhya.mdps.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.cdac.esaadhya.mdps.entity.ChildSelection;
import com.cdac.esaadhya.mdps.repository.ChildSelectionRepository;

@Service
public class ChildSelectionService {

    @Autowired
    private ChildSelectionRepository childSelectionRepository;

    public List<ChildSelection> getAllChildren() {
        return childSelectionRepository.findAll();
    }

    public ChildSelection registerChild(ChildSelection childSelection) {
        return childSelectionRepository.save(childSelection);
    }

    public ChildSelection getChildByName(String name) {
        return childSelectionRepository.findByName(name)
                .orElseThrow(() -> new RuntimeException("Child not found with name: " + name));
    }
}

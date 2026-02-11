package com.cdac.esaadhya.mdps.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.cdac.esaadhya.mdps.model.ComputerModel;
import com.cdac.esaadhya.mdps.repository.ComputerRepository;

@Service
public class ComputerService {

    @Autowired
    private ComputerRepository computerRepository;

    public ComputerModel getComputerBySectionname(String sectionname) {
        if (sectionname == null || sectionname.isEmpty()) {
            throw new IllegalArgumentException("Section name cannot be null or empty.");
        }

        ComputerModel computer = computerRepository.findBySectionname(sectionname);
        if (computer == null) {
            throw new RuntimeException("No computer found for section name: " + sectionname);
        }
        return computer;
    }

    public List<ComputerModel> getAllComputers() {
        return computerRepository.findAll();
    }

    public ComputerModel saveComputer(ComputerModel computer) {
        if (computer == null) {
            throw new IllegalArgumentException("Computer model cannot be null.");
        }
        return computerRepository.save(computer);
    }

    public void deleteComputer(String id) {
        if (!computerRepository.existsById(id)) {
            throw new RuntimeException("No computer found with ID: " + id);
        }
        computerRepository.deleteById(id);
    }
}

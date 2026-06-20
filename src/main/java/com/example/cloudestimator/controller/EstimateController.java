package com.example.cloudestimator.controller;

import com.example.cloudestimator.dto.EstimateRequest;
import com.example.cloudestimator.entity.Estimate;
import com.example.cloudestimator.service.EstimateService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/estimates")
@CrossOrigin(origins = "*")
public class EstimateController {

    private final EstimateService service;

    public EstimateController(EstimateService service) {
        this.service = service;
    }

    @GetMapping
    public List<Estimate> getAll() {
        return service.getAllEstimates();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Estimate> getById(@PathVariable Long id) {
        return service.getEstimate(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Estimate> create(
            @Valid @RequestBody EstimateRequest request) {

        Estimate estimate = service.createEstimate(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(estimate);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.deleteEstimate(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/search")
    public List<Estimate> search(
            @RequestParam(required = false) String projectName,
            @RequestParam(required = false) String date) {

        return service.searchEstimates(projectName, date);
    }
}
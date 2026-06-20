package com.example.cloudestimator.service;

import com.example.cloudestimator.dto.EstimateRequest;
import com.example.cloudestimator.entity.Estimate;

import java.util.List;
import java.util.Optional;

public interface EstimateService {

    List<Estimate> getAllEstimates();

    Optional<Estimate> getEstimate(Long id);

    Estimate createEstimate(EstimateRequest request);

    void deleteEstimate(Long id);

    List<Estimate> searchEstimates(String projectName, String date);
}
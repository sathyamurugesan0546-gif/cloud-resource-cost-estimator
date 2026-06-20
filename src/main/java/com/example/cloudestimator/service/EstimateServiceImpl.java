package com.example.cloudestimator.service;

import com.example.cloudestimator.dto.EstimateRequest;
import com.example.cloudestimator.entity.Estimate;
import com.example.cloudestimator.repository.EstimateRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@Transactional
public class EstimateServiceImpl implements EstimateService {

    private final EstimateRepository repository;

    private static final double T2_MICRO = 0.0116;
    private static final double T2_SMALL = 0.023;
    private static final double T3_MEDIUM = 0.0416;
    private static final double T3_LARGE = 0.0832;

    private static final double S3_PER_GB = 0.023;

    private static final double DB_T3_MICRO = 0.017;
    private static final double DB_T3_SMALL = 0.034;

    public EstimateServiceImpl(EstimateRepository repository) {
        this.repository = repository;
    }

    @Override
    public List<Estimate> getAllEstimates() {
        return repository.findAll().stream()
                .sorted((a, b) -> b.getCreatedAt().compareTo(a.getCreatedAt()))
                .collect(Collectors.toList());
    }

    @Override
    public Optional<Estimate> getEstimate(Long id) {
        return repository.findById(id);
    }

    @Override
    public Estimate createEstimate(EstimateRequest request) {

        double ec2Cost = 0;
        double s3Cost = 0;
        double rdsCost = 0;

        if (request.getEc2Type() != null && request.getEc2Hours() != null) {
            switch (request.getEc2Type()) {
                case "t2.micro":
                    ec2Cost = request.getEc2Hours() * T2_MICRO;
                    break;
                case "t2.small":
                    ec2Cost = request.getEc2Hours() * T2_SMALL;
                    break;
                case "t3.medium":
                    ec2Cost = request.getEc2Hours() * T3_MEDIUM;
                    break;
                case "t3.large":
                    ec2Cost = request.getEc2Hours() * T3_LARGE;
                    break;
            }
        }

        if (request.getS3Storage() != null) {
            s3Cost = request.getS3Storage() * S3_PER_GB;
        }

        if (request.getRdsType() != null && request.getRdsHours() != null) {
            switch (request.getRdsType()) {
                case "db.t3.micro":
                    rdsCost = request.getRdsHours() * DB_T3_MICRO;
                    break;
                case "db.t3.small":
                    rdsCost = request.getRdsHours() * DB_T3_SMALL;
                    break;
            }
        }

        Estimate estimate = new Estimate();

        estimate.setProjectName(request.getProjectName());
        estimate.setEc2Type(request.getEc2Type());
        estimate.setEc2Hours(request.getEc2Hours());
        estimate.setS3Storage(request.getS3Storage());
        estimate.setRdsType(request.getRdsType());
        estimate.setRdsHours(request.getRdsHours());

        estimate.setEc2Cost(round(ec2Cost));
        estimate.setS3Cost(round(s3Cost));
        estimate.setRdsCost(round(rdsCost));

        estimate.setTotalCost(round(ec2Cost + s3Cost + rdsCost));
        estimate.setCreatedAt(LocalDateTime.now());

        return repository.save(estimate);
    }

    @Override
    public void deleteEstimate(Long id) {
        repository.deleteById(id);
    }

    @Override
    public List<Estimate> searchEstimates(String projectName, String date) {

        if (projectName != null && !projectName.isBlank()) {
            return repository.searchByProjectName(projectName);
        }

        if (date != null && !date.isBlank()) {
            LocalDate localDate = LocalDate.parse(date);

            return repository.findAll().stream()
                    .filter(e -> e.getCreatedAt() != null
                            && e.getCreatedAt().toLocalDate().equals(localDate))
                    .collect(Collectors.toList());
        }

        return repository.findAll();
    }

    private double round(double value) {
        return Math.round(value * 100.0) / 100.0;
    }
}
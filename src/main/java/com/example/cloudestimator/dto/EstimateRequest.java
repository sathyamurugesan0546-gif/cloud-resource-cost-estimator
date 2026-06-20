package com.example.cloudestimator.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

public class EstimateRequest {

    @NotBlank(message = "Project name is required")
    private String projectName;

    private String ec2Type;

    @Min(value = 0, message = "EC2 hours cannot be negative")
    private Double ec2Hours;

    @Min(value = 0, message = "S3 storage cannot be negative")
    private Double s3Storage;

    private String rdsType;

    @Min(value = 0, message = "RDS hours cannot be negative")
    private Double rdsHours;

    public EstimateRequest() {
    }

    public String getProjectName() {
        return projectName;
    }

    public void setProjectName(String projectName) {
        this.projectName = projectName;
    }

    public String getEc2Type() {
        return ec2Type;
    }

    public void setEc2Type(String ec2Type) {
        this.ec2Type = ec2Type;
    }

    public Double getEc2Hours() {
        return ec2Hours;
    }

    public void setEc2Hours(Double ec2Hours) {
        this.ec2Hours = ec2Hours;
    }

    public Double getS3Storage() {
        return s3Storage;
    }

    public void setS3Storage(Double s3Storage) {
        this.s3Storage = s3Storage;
    }

    public String getRdsType() {
        return rdsType;
    }

    public void setRdsType(String rdsType) {
        this.rdsType = rdsType;
    }

    public Double getRdsHours() {
        return rdsHours;
    }

    public void setRdsHours(Double rdsHours) {
        this.rdsHours = rdsHours;
    }
}
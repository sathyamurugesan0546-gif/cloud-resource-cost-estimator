package com.example.cloudestimator.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

/**
 * Estimate entity corresponds to the 'estimates' table.
 */
@Entity
@Table(name = "estimates")
public class Estimate {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name="project_name", nullable = false)
    private String projectName;

    @Column(name="ec2_type")
    private String ec2Type;

    @Column(name="ec2_hours")
    private Double ec2Hours;

    @Column(name="s3_storage")
    private Double s3Storage;

    @Column(name="rds_type")
    private String rdsType;

    @Column(name="rds_hours")
    private Double rdsHours;

    @Column(name="ec2_cost")
    private Double ec2Cost;

    @Column(name="s3_cost")
    private Double s3Cost;

    @Column(name="rds_cost")
    private Double rdsCost;

    @Column(name="total_cost")
    private Double totalCost;

    @Column(name="created_at")
    private LocalDateTime createdAt;

    public Estimate() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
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

    public Double getEc2Cost() {
        return ec2Cost;
    }

    public void setEc2Cost(Double ec2Cost) {
        this.ec2Cost = ec2Cost;
    }

    public Double getS3Cost() {
        return s3Cost;
    }

    public void setS3Cost(Double s3Cost) {
        this.s3Cost = s3Cost;
    }

    public Double getRdsCost() {
        return rdsCost;
    }

    public void setRdsCost(Double rdsCost) {
        this.rdsCost = rdsCost;
    }

    public Double getTotalCost() {
        return totalCost;
    }

    public void setTotalCost(Double totalCost) {
        this.totalCost = totalCost;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
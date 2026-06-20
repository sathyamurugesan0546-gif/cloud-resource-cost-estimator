package com.example.cloudestimator.repository;

import com.example.cloudestimator.entity.Estimate;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface EstimateRepository extends JpaRepository<Estimate, Long> {

    @Query("SELECT e FROM Estimate e WHERE LOWER(e.projectName) LIKE LOWER(CONCAT('%', :q, '%'))")
    List<Estimate> searchByProjectName(@Param("q") String query);

    @Query("SELECT e FROM Estimate e WHERE FUNCTION('DATE', e.createdAt) = :date")
    List<Estimate> searchByDate(@Param("date") java.time.LocalDateTime date);
}
package com.ecoenv.monitor.controller;

import com.ecoenv.monitor.model.SoilQualityData;
import com.ecoenv.monitor.service.SoilQualityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/soil-quality")
public class SoilQualityController {

    @Autowired
    private SoilQualityService soilQualityService;

    @GetMapping
    public ResponseEntity<List<SoilQualityData>> getAllData() {
        List<SoilQualityData> dataList = soilQualityService.getAllData();
        return ResponseEntity.ok(dataList);
    }

    @GetMapping("/{id}")
    public ResponseEntity<SoilQualityData> getDataById(@PathVariable String id) {
        Optional<SoilQualityData> data = soilQualityService.getDataById(id);
        return data.map(ResponseEntity::ok)
                   .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<SoilQualityData> createData(@RequestBody SoilQualityData data) {
        SoilQualityData createdData = soilQualityService.createData(data);
        return ResponseEntity.ok(createdData);
    }

    @PutMapping("/{id}")
    public ResponseEntity<SoilQualityData> updateData(@PathVariable String id, @RequestBody SoilQualityData data) {
        SoilQualityData updatedData = soilQualityService.updateData(id, data);
        if (updatedData != null) {
            return ResponseEntity.ok(updatedData);
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteData(@PathVariable String id) {
        boolean deleted = soilQualityService.deleteData(id);
        if (deleted) {
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}
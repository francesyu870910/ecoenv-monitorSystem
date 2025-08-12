package com.ecoenv.monitor.controller;

import com.ecoenv.monitor.model.AirQualityData;
import com.ecoenv.monitor.service.AirQualityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/air-quality")
public class AirQualityController {

    @Autowired
    private AirQualityService airQualityService;

    @GetMapping
    public ResponseEntity<List<AirQualityData>> getAllData() {
        List<AirQualityData> dataList = airQualityService.getAllData();
        return ResponseEntity.ok(dataList);
    }

    @GetMapping("/{id}")
    public ResponseEntity<AirQualityData> getDataById(@PathVariable String id) {
        Optional<AirQualityData> data = airQualityService.getDataById(id);
        return data.map(ResponseEntity::ok)
                   .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<AirQualityData> createData(@RequestBody AirQualityData data) {
        AirQualityData createdData = airQualityService.createData(data);
        return ResponseEntity.ok(createdData);
    }

    @PutMapping("/{id}")
    public ResponseEntity<AirQualityData> updateData(@PathVariable String id, @RequestBody AirQualityData data) {
        AirQualityData updatedData = airQualityService.updateData(id, data);
        if (updatedData != null) {
            return ResponseEntity.ok(updatedData);
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteData(@PathVariable String id) {
        boolean deleted = airQualityService.deleteData(id);
        if (deleted) {
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}
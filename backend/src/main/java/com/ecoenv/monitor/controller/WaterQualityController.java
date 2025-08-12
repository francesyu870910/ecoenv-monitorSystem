package com.ecoenv.monitor.controller;

import com.ecoenv.monitor.model.WaterQualityData;
import com.ecoenv.monitor.service.WaterQualityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/water-quality")
public class WaterQualityController {

    @Autowired
    private WaterQualityService waterQualityService;

    @GetMapping
    public ResponseEntity<List<WaterQualityData>> getAllData() {
        List<WaterQualityData> dataList = waterQualityService.getAllData();
        return ResponseEntity.ok(dataList);
    }

    @GetMapping("/{id}")
    public ResponseEntity<WaterQualityData> getDataById(@PathVariable String id) {
        Optional<WaterQualityData> data = waterQualityService.getDataById(id);
        return data.map(ResponseEntity::ok)
                   .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<WaterQualityData> createData(@RequestBody WaterQualityData waterQualityData) {
        try {
            WaterQualityData createdData = waterQualityService.createData(waterQualityData);
            return ResponseEntity.ok(createdData);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<WaterQualityData> updateData(@PathVariable String id, @RequestBody WaterQualityData waterQualityData) {
        try {
            Optional<WaterQualityData> updatedData = waterQualityService.updateData(id, waterQualityData);
            return updatedData.map(ResponseEntity::ok)
                             .orElse(ResponseEntity.notFound().build());
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteData(@PathVariable String id) {
        try {
            boolean deleted = waterQualityService.deleteData(id);
            return deleted ? ResponseEntity.ok().build() : ResponseEntity.notFound().build();
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
}
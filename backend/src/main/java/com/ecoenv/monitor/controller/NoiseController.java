package com.ecoenv.monitor.controller;

import com.ecoenv.monitor.model.NoiseData;
import com.ecoenv.monitor.service.NoiseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/noise-monitoring")
public class NoiseController {

    @Autowired
    private NoiseService noiseService;

    @GetMapping
    public ResponseEntity<List<NoiseData>> getAllData() {
        List<NoiseData> dataList = noiseService.getAllData();
        return ResponseEntity.ok(dataList);
    }

    @GetMapping("/{id}")
    public ResponseEntity<NoiseData> getDataById(@PathVariable String id) {
        Optional<NoiseData> data = noiseService.getDataById(id);
        return data.map(ResponseEntity::ok)
                   .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<NoiseData> createData(@RequestBody NoiseData noiseData) {
        try {
            NoiseData createdData = noiseService.createData(noiseData);
            return ResponseEntity.ok(createdData);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<NoiseData> updateData(@PathVariable String id, @RequestBody NoiseData noiseData) {
        try {
            Optional<NoiseData> updatedData = noiseService.updateData(id, noiseData);
            return updatedData.map(ResponseEntity::ok)
                             .orElse(ResponseEntity.notFound().build());
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteData(@PathVariable String id) {
        try {
            boolean deleted = noiseService.deleteData(id);
            return deleted ? ResponseEntity.ok().build() : ResponseEntity.notFound().build();
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
}
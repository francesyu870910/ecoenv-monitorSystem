package com.ecoenv.monitor.controller;

import com.ecoenv.monitor.model.CarbonSinkData;
import com.ecoenv.monitor.service.CarbonSinkService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/carbon-sink")
public class CarbonSinkController {

    @Autowired
    private CarbonSinkService carbonSinkService;

    @GetMapping
    public ResponseEntity<List<CarbonSinkData>> getAllData() {
        List<CarbonSinkData> dataList = carbonSinkService.getAllData();
        return ResponseEntity.ok(dataList);
    }

    @GetMapping("/{id}")
    public ResponseEntity<CarbonSinkData> getDataById(@PathVariable String id) {
        Optional<CarbonSinkData> data = carbonSinkService.getDataById(id);
        return data.map(ResponseEntity::ok)
                   .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<CarbonSinkData> createData(@RequestBody CarbonSinkData carbonSinkData) {
        try {
            CarbonSinkData createdData = carbonSinkService.createData(carbonSinkData);
            return ResponseEntity.ok(createdData);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<CarbonSinkData> updateData(@PathVariable String id, @RequestBody CarbonSinkData carbonSinkData) {
        try {
            Optional<CarbonSinkData> updatedData = carbonSinkService.updateData(id, carbonSinkData);
            return updatedData.map(ResponseEntity::ok)
                             .orElse(ResponseEntity.notFound().build());
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteData(@PathVariable String id) {
        try {
            boolean deleted = carbonSinkService.deleteData(id);
            return deleted ? ResponseEntity.ok().build() : ResponseEntity.notFound().build();
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
}
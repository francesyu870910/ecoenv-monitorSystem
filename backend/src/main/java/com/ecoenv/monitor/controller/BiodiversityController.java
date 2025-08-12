package com.ecoenv.monitor.controller;

import com.ecoenv.monitor.model.BiodiversityData;
import com.ecoenv.monitor.service.BiodiversityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/biodiversity")
public class BiodiversityController {

    @Autowired
    private BiodiversityService biodiversityService;

    @GetMapping
    public ResponseEntity<List<BiodiversityData>> getAllData() {
        List<BiodiversityData> dataList = biodiversityService.getAllData();
        return ResponseEntity.ok(dataList);
    }

    @GetMapping("/{id}")
    public ResponseEntity<BiodiversityData> getDataById(@PathVariable String id) {
        Optional<BiodiversityData> data = biodiversityService.getDataById(id);
        return data.map(ResponseEntity::ok)
                   .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<BiodiversityData> createData(@RequestBody BiodiversityData biodiversityData) {
        try {
            BiodiversityData createdData = biodiversityService.createData(biodiversityData);
            return ResponseEntity.ok(createdData);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<BiodiversityData> updateData(@PathVariable String id, @RequestBody BiodiversityData biodiversityData) {
        try {
            Optional<BiodiversityData> updatedData = biodiversityService.updateData(id, biodiversityData);
            return updatedData.map(ResponseEntity::ok)
                             .orElse(ResponseEntity.notFound().build());
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteData(@PathVariable String id) {
        try {
            boolean deleted = biodiversityService.deleteData(id);
            return deleted ? ResponseEntity.ok().build() : ResponseEntity.notFound().build();
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
}
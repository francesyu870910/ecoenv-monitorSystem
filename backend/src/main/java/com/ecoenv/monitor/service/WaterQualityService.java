package com.ecoenv.monitor.service;

import com.ecoenv.monitor.model.WaterQualityData;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;

import java.io.File;
import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;
import java.time.Instant;

@Service
public class WaterQualityService {
    private final ObjectMapper objectMapper = new ObjectMapper();
    private final String dataFilePath = "backend/src/main/resources/data/water-quality.json";

    public List<WaterQualityData> getAllData() {
        try {
            File file = new File(dataFilePath);
            if (!file.exists()) {
                return List.of();
            }
            Map<String, Object> data = objectMapper.readValue(file, new TypeReference<Map<String, Object>>() {});
            List<WaterQualityData> dataList = objectMapper.convertValue(data.get("waterQualityData"), new TypeReference<List<WaterQualityData>>() {});
            return dataList != null ? dataList : List.of();
        } catch (IOException e) {
            e.printStackTrace();
            return List.of();
        }
    }

    public Optional<WaterQualityData> getDataById(String id) {
        return getAllData().stream()
                .filter(data -> data.getId().equals(id))
                .findFirst();
    }

    public WaterQualityData createData(WaterQualityData newData) {
        try {
            newData.setId("water_" + UUID.randomUUID().toString().substring(0, 8));
            
            List<WaterQualityData> currentData = getAllData();
            currentData.add(newData);
            
            Map<String, Object> fileData = Map.of("waterQualityData", currentData);
            objectMapper.writerWithDefaultPrettyPrinter().writeValue(new File(dataFilePath), fileData);
            
            return newData;
        } catch (IOException e) {
            e.printStackTrace();
            throw new RuntimeException("Failed to create water quality data", e);
        }
    }

    public Optional<WaterQualityData> updateData(String id, WaterQualityData updatedData) {
        try {
            List<WaterQualityData> currentData = getAllData();
            for (int i = 0; i < currentData.size(); i++) {
                if (currentData.get(i).getId().equals(id)) {
                    updatedData.setId(id);
                    currentData.set(i, updatedData);
                    
                    Map<String, Object> fileData = Map.of("waterQualityData", currentData);
                    objectMapper.writerWithDefaultPrettyPrinter().writeValue(new File(dataFilePath), fileData);
                    
                    return Optional.of(updatedData);
                }
            }
            return Optional.empty();
        } catch (IOException e) {
            e.printStackTrace();
            throw new RuntimeException("Failed to update water quality data", e);
        }
    }

    public boolean deleteData(String id) {
        try {
            List<WaterQualityData> currentData = getAllData();
            boolean removed = currentData.removeIf(data -> data.getId().equals(id));
            
            if (removed) {
                Map<String, Object> fileData = Map.of("waterQualityData", currentData);
                objectMapper.writerWithDefaultPrettyPrinter().writeValue(new File(dataFilePath), fileData);
            }
            
            return removed;
        } catch (IOException e) {
            e.printStackTrace();
            throw new RuntimeException("Failed to delete water quality data", e);
        }
    }
}
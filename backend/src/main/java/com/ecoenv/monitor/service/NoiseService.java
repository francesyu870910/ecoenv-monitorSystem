package com.ecoenv.monitor.service;

import com.ecoenv.monitor.model.NoiseData;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;

import java.io.File;
import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

@Service
public class NoiseService {
    private final ObjectMapper objectMapper = new ObjectMapper();
    private final String dataFilePath = "backend/src/main/resources/data/noise-monitoring.json";

    public List<NoiseData> getAllData() {
        try {
            File file = new File(dataFilePath);
            if (!file.exists()) {
                return List.of();
            }
            Map<String, Object> data = objectMapper.readValue(file, new TypeReference<Map<String, Object>>() {});
            List<NoiseData> dataList = objectMapper.convertValue(data.get("noiseData"), new TypeReference<List<NoiseData>>() {});
            return dataList != null ? dataList : List.of();
        } catch (IOException e) {
            e.printStackTrace();
            return List.of();
        }
    }

    public Optional<NoiseData> getDataById(String id) {
        return getAllData().stream()
                .filter(data -> data.getId().equals(id))
                .findFirst();
    }

    public NoiseData createData(NoiseData newData) {
        try {
            newData.setId("noise_" + UUID.randomUUID().toString().substring(0, 8));
            
            List<NoiseData> currentData = getAllData();
            currentData.add(newData);
            
            Map<String, Object> fileData = Map.of("noiseData", currentData);
            objectMapper.writerWithDefaultPrettyPrinter().writeValue(new File(dataFilePath), fileData);
            
            return newData;
        } catch (IOException e) {
            e.printStackTrace();
            throw new RuntimeException("Failed to create noise data", e);
        }
    }

    public Optional<NoiseData> updateData(String id, NoiseData updatedData) {
        try {
            List<NoiseData> currentData = getAllData();
            for (int i = 0; i < currentData.size(); i++) {
                if (currentData.get(i).getId().equals(id)) {
                    updatedData.setId(id);
                    currentData.set(i, updatedData);
                    
                    Map<String, Object> fileData = Map.of("noiseData", currentData);
                    objectMapper.writerWithDefaultPrettyPrinter().writeValue(new File(dataFilePath), fileData);
                    
                    return Optional.of(updatedData);
                }
            }
            return Optional.empty();
        } catch (IOException e) {
            e.printStackTrace();
            throw new RuntimeException("Failed to update noise data", e);
        }
    }

    public boolean deleteData(String id) {
        try {
            List<NoiseData> currentData = getAllData();
            boolean removed = currentData.removeIf(data -> data.getId().equals(id));
            
            if (removed) {
                Map<String, Object> fileData = Map.of("noiseData", currentData);
                objectMapper.writerWithDefaultPrettyPrinter().writeValue(new File(dataFilePath), fileData);
            }
            
            return removed;
        } catch (IOException e) {
            e.printStackTrace();
            throw new RuntimeException("Failed to delete noise data", e);
        }
    }
}
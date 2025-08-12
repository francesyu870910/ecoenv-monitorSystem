package com.ecoenv.monitor.service;

import com.ecoenv.monitor.model.CarbonSinkData;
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
public class CarbonSinkService {
    private final ObjectMapper objectMapper = new ObjectMapper();
    private final String dataFilePath = "backend/src/main/resources/data/carbon-sink.json";

    public List<CarbonSinkData> getAllData() {
        try {
            File file = new File(dataFilePath);
            if (!file.exists()) {
                return List.of();
            }
            Map<String, Object> data = objectMapper.readValue(file, new TypeReference<Map<String, Object>>() {});
            List<CarbonSinkData> dataList = objectMapper.convertValue(data.get("carbonSinkData"), new TypeReference<List<CarbonSinkData>>() {});
            return dataList != null ? dataList : List.of();
        } catch (IOException e) {
            e.printStackTrace();
            return List.of();
        }
    }

    public Optional<CarbonSinkData> getDataById(String id) {
        return getAllData().stream()
                .filter(data -> data.getId().equals(id))
                .findFirst();
    }

    public CarbonSinkData createData(CarbonSinkData newData) {
        try {
            newData.setId("carbon_" + UUID.randomUUID().toString().substring(0, 8));
            
            List<CarbonSinkData> currentData = getAllData();
            currentData.add(newData);
            
            Map<String, Object> fileData = Map.of("carbonSinkData", currentData);
            objectMapper.writerWithDefaultPrettyPrinter().writeValue(new File(dataFilePath), fileData);
            
            return newData;
        } catch (IOException e) {
            e.printStackTrace();
            throw new RuntimeException("Failed to create carbon sink data", e);
        }
    }

    public Optional<CarbonSinkData> updateData(String id, CarbonSinkData updatedData) {
        try {
            List<CarbonSinkData> currentData = getAllData();
            for (int i = 0; i < currentData.size(); i++) {
                if (currentData.get(i).getId().equals(id)) {
                    updatedData.setId(id);
                    currentData.set(i, updatedData);
                    
                    Map<String, Object> fileData = Map.of("carbonSinkData", currentData);
                    objectMapper.writerWithDefaultPrettyPrinter().writeValue(new File(dataFilePath), fileData);
                    
                    return Optional.of(updatedData);
                }
            }
            return Optional.empty();
        } catch (IOException e) {
            e.printStackTrace();
            throw new RuntimeException("Failed to update carbon sink data", e);
        }
    }

    public boolean deleteData(String id) {
        try {
            List<CarbonSinkData> currentData = getAllData();
            boolean removed = currentData.removeIf(data -> data.getId().equals(id));
            
            if (removed) {
                Map<String, Object> fileData = Map.of("carbonSinkData", currentData);
                objectMapper.writerWithDefaultPrettyPrinter().writeValue(new File(dataFilePath), fileData);
            }
            
            return removed;
        } catch (IOException e) {
            e.printStackTrace();
            throw new RuntimeException("Failed to delete carbon sink data", e);
        }
    }
}
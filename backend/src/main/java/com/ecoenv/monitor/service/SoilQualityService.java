package com.ecoenv.monitor.service;

import com.ecoenv.monitor.model.SoilQualityData;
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
public class SoilQualityService {
    private final ObjectMapper objectMapper = new ObjectMapper();
    private final String dataFilePath = "backend/src/main/resources/data/soil-quality.json";

    public List<SoilQualityData> getAllData() {
        try {
            Map<String, Object> data = objectMapper.readValue(new File(dataFilePath), new TypeReference<Map<String, Object>>() {});
            List<SoilQualityData> soilQualityData = objectMapper.convertValue(data.get("soilQualityData"), new TypeReference<List<SoilQualityData>>() {});
            return soilQualityData;
        } catch (IOException e) {
            throw new RuntimeException("读取土壤质量数据失败", e);
        }
    }

    public Optional<SoilQualityData> getDataById(String id) {
        return getAllData().stream()
                .filter(data -> data.getId().equals(id))
                .findFirst();
    }

    public SoilQualityData createData(SoilQualityData soilQualityData) {
        try {
            soilQualityData.setId("soil_" + UUID.randomUUID().toString().substring(0, 8));
            soilQualityData.setCreatedAt(Instant.now().toString());
            soilQualityData.setMeasureTime(Instant.now().toString());

            List<SoilQualityData> dataList = getAllData();
            dataList.add(soilQualityData);

            Map<String, Object> data = Map.of("soilQualityData", dataList);
            objectMapper.writeValue(new File(dataFilePath), data);

            return soilQualityData;
        } catch (IOException e) {
            throw new RuntimeException("创建土壤质量数据失败", e);
        }
    }

    public SoilQualityData updateData(String id, SoilQualityData updatedData) {
        try {
            List<SoilQualityData> dataList = getAllData();
            Optional<SoilQualityData> existingData = dataList.stream()
                    .filter(data -> data.getId().equals(id))
                    .findFirst();

            if (existingData.isPresent()) {
                SoilQualityData data = existingData.get();
                data.setSiteName(updatedData.getSiteName());
                data.setLocation(updatedData.getLocation());
                data.setSoilType(updatedData.getSoilType());
                data.setPh(updatedData.getPh());
                data.setOrganicMatter(updatedData.getOrganicMatter());
                data.setTotalNitrogen(updatedData.getTotalNitrogen());
                data.setAvailablePhosphorus(updatedData.getAvailablePhosphorus());
                data.setAvailablePotassium(updatedData.getAvailablePotassium());
                data.setHeavyMetals(updatedData.getHeavyMetals());
                data.setSoilMoisture(updatedData.getSoilMoisture());
                data.setSoilTemperature(updatedData.getSoilTemperature());
                data.setConductivity(updatedData.getConductivity());
                data.setQualityLevel(updatedData.getQualityLevel());
                data.setSampleDepth(updatedData.getSampleDepth());

                Map<String, Object> dataMap = Map.of("soilQualityData", dataList);
                objectMapper.writeValue(new File(dataFilePath), dataMap);

                return data;
            }
            return null;
        } catch (IOException e) {
            throw new RuntimeException("更新土壤质量数据失败", e);
        }
    }

    public boolean deleteData(String id) {
        try {
            List<SoilQualityData> dataList = getAllData();
            boolean removed = dataList.removeIf(data -> data.getId().equals(id));

            if (removed) {
                Map<String, Object> data = Map.of("soilQualityData", dataList);
                objectMapper.writeValue(new File(dataFilePath), data);
            }

            return removed;
        } catch (IOException e) {
            throw new RuntimeException("删除土壤质量数据失败", e);
        }
    }
}
package com.ecoenv.monitor.service;

import com.ecoenv.monitor.model.AirQualityData;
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
public class AirQualityService {
    private final ObjectMapper objectMapper = new ObjectMapper();
    private final String dataFilePath = "backend/src/main/resources/data/air-quality.json";

    public List<AirQualityData> getAllData() {
        try {
            Map<String, Object> data = objectMapper.readValue(new File(dataFilePath), new TypeReference<Map<String, Object>>() {});
            List<AirQualityData> airQualityData = objectMapper.convertValue(data.get("airQualityData"), new TypeReference<List<AirQualityData>>() {});
            return airQualityData;
        } catch (IOException e) {
            throw new RuntimeException("读取空气质量数据失败", e);
        }
    }

    public Optional<AirQualityData> getDataById(String id) {
        return getAllData().stream()
                .filter(data -> data.getId().equals(id))
                .findFirst();
    }

    public AirQualityData createData(AirQualityData airQualityData) {
        try {
            airQualityData.setId("air_" + UUID.randomUUID().toString().substring(0, 8));
            airQualityData.setCreatedAt(Instant.now().toString());
            airQualityData.setMeasureTime(Instant.now().toString());

            List<AirQualityData> dataList = getAllData();
            dataList.add(airQualityData);

            Map<String, Object> data = Map.of("airQualityData", dataList);
            objectMapper.writeValue(new File(dataFilePath), data);

            return airQualityData;
        } catch (IOException e) {
            throw new RuntimeException("创建空气质量数据失败", e);
        }
    }

    public AirQualityData updateData(String id, AirQualityData updatedData) {
        try {
            List<AirQualityData> dataList = getAllData();
            Optional<AirQualityData> existingData = dataList.stream()
                    .filter(data -> data.getId().equals(id))
                    .findFirst();

            if (existingData.isPresent()) {
                AirQualityData data = existingData.get();
                data.setStationName(updatedData.getStationName());
                data.setLocation(updatedData.getLocation());
                data.setPm25(updatedData.getPm25());
                data.setPm10(updatedData.getPm10());
                data.setSo2(updatedData.getSo2());
                data.setNo2(updatedData.getNo2());
                data.setCo(updatedData.getCo());
                data.setO3(updatedData.getO3());
                data.setAqi(updatedData.getAqi());
                data.setPrimaryPollutant(updatedData.getPrimaryPollutant());
                data.setAirQualityLevel(updatedData.getAirQualityLevel());
                data.setTemperature(updatedData.getTemperature());
                data.setHumidity(updatedData.getHumidity());
                data.setWindSpeed(updatedData.getWindSpeed());
                data.setWindDirection(updatedData.getWindDirection());

                Map<String, Object> dataMap = Map.of("airQualityData", dataList);
                objectMapper.writeValue(new File(dataFilePath), dataMap);

                return data;
            }
            return null;
        } catch (IOException e) {
            throw new RuntimeException("更新空气质量数据失败", e);
        }
    }

    public boolean deleteData(String id) {
        try {
            List<AirQualityData> dataList = getAllData();
            boolean removed = dataList.removeIf(data -> data.getId().equals(id));

            if (removed) {
                Map<String, Object> data = Map.of("airQualityData", dataList);
                objectMapper.writeValue(new File(dataFilePath), data);
            }

            return removed;
        } catch (IOException e) {
            throw new RuntimeException("删除空气质量数据失败", e);
        }
    }
}
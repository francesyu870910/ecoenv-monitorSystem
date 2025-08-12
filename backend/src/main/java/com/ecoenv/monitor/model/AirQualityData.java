package com.ecoenv.monitor.model;

import com.fasterxml.jackson.annotation.JsonProperty;

public class AirQualityData {
    private String id;
    @JsonProperty("stationId")
    private String stationId;
    @JsonProperty("stationName")
    private String stationName;
    private Location location;
    private double pm25;
    private double pm10;
    private double so2;
    private double no2;
    private double co;
    private double o3;
    private int aqi;
    @JsonProperty("primaryPollutant")
    private String primaryPollutant;
    @JsonProperty("airQualityLevel")
    private String airQualityLevel;
    private double temperature;
    private double humidity;
    @JsonProperty("windSpeed")
    private double windSpeed;
    @JsonProperty("windDirection")
    private String windDirection;
    @JsonProperty("measureTime")
    private String measureTime;
    @JsonProperty("createdAt")
    private String createdAt;

    public static class Location {
        private double latitude;
        private double longitude;
        private String address;

        public double getLatitude() { return latitude; }
        public void setLatitude(double latitude) { this.latitude = latitude; }

        public double getLongitude() { return longitude; }
        public void setLongitude(double longitude) { this.longitude = longitude; }

        public String getAddress() { return address; }
        public void setAddress(String address) { this.address = address; }
    }

    public AirQualityData() {}

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getStationId() { return stationId; }
    public void setStationId(String stationId) { this.stationId = stationId; }

    public String getStationName() { return stationName; }
    public void setStationName(String stationName) { this.stationName = stationName; }

    public Location getLocation() { return location; }
    public void setLocation(Location location) { this.location = location; }

    public double getPm25() { return pm25; }
    public void setPm25(double pm25) { this.pm25 = pm25; }

    public double getPm10() { return pm10; }
    public void setPm10(double pm10) { this.pm10 = pm10; }

    public double getSo2() { return so2; }
    public void setSo2(double so2) { this.so2 = so2; }

    public double getNo2() { return no2; }
    public void setNo2(double no2) { this.no2 = no2; }

    public double getCo() { return co; }
    public void setCo(double co) { this.co = co; }

    public double getO3() { return o3; }
    public void setO3(double o3) { this.o3 = o3; }

    public int getAqi() { return aqi; }
    public void setAqi(int aqi) { this.aqi = aqi; }

    public String getPrimaryPollutant() { return primaryPollutant; }
    public void setPrimaryPollutant(String primaryPollutant) { this.primaryPollutant = primaryPollutant; }

    public String getAirQualityLevel() { return airQualityLevel; }
    public void setAirQualityLevel(String airQualityLevel) { this.airQualityLevel = airQualityLevel; }

    public double getTemperature() { return temperature; }
    public void setTemperature(double temperature) { this.temperature = temperature; }

    public double getHumidity() { return humidity; }
    public void setHumidity(double humidity) { this.humidity = humidity; }

    public double getWindSpeed() { return windSpeed; }
    public void setWindSpeed(double windSpeed) { this.windSpeed = windSpeed; }

    public String getWindDirection() { return windDirection; }
    public void setWindDirection(String windDirection) { this.windDirection = windDirection; }

    public String getMeasureTime() { return measureTime; }
    public void setMeasureTime(String measureTime) { this.measureTime = measureTime; }

    public String getCreatedAt() { return createdAt; }
    public void setCreatedAt(String createdAt) { this.createdAt = createdAt; }
}
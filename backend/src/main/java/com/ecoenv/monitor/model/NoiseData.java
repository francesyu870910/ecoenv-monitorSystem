package com.ecoenv.monitor.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;

@JsonIgnoreProperties(ignoreUnknown = true)
public class NoiseData {
    private String id;
    @JsonProperty("stationId")
    private String stationId;
    @JsonProperty("stationName")
    private String stationName;
    private Location location;
    
    // 监测基本信息
    private String monitorType; // 监测类型
    private String areaType; // 区域类型
    private String measureTime;
    private String measurePerson;
    private String weatherCondition;
    private double temperature;
    private double humidity;
    private double windSpeed;
    
    // 噪声测量数据
    private double instantaneousLevel; // 瞬时声级 (dB)
    private double equivalentLevel; // 等效连续A声级 LAeq (dB)
    private double maxLevel; // 最大声级 LAmax (dB)
    private double minLevel; // 最小声级 LAmin (dB)
    private double l10; // 累积百分声级 L10 (dB)
    private double l50; // 累积百分声级 L50 (dB)
    private double l90; // 累积百分声级 L90 (dB)
    
    // 频谱分析数据
    private double lowFrequency; // 低频噪声 (125Hz以下) (dB)
    private double midFrequency; // 中频噪声 (125-4000Hz) (dB)
    private double highFrequency; // 高频噪声 (4000Hz以上) (dB)
    
    // 昼夜噪声数据
    private double dayTimeLevel; // 昼间噪声级 (6:00-22:00) (dB)
    private double nightTimeLevel; // 夜间噪声级 (22:00-6:00) (dB)
    private double dayNightLevel; // 昼夜等效声级 Ldn (dB)
    
    // 噪声评价
    private String noiseLevel; // 噪声等级
    private String noiseDescription; // 噪声描述
    private boolean exceedsStandard; // 是否超标
    private String applicableStandard; // 适用标准
    private double standardLimit; // 标准限值 (dB)
    private double exceedValue; // 超标值 (dB)
    
    // 噪声源分析
    private String primaryNoiseSource; // 主要噪声源
    private String noiseCharacteristics; // 噪声特征
    private String impactAssessment; // 影响评估
    
    // 构造函数
    public NoiseData() {}

    // Getter 和 Setter 方法
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getStationId() { return stationId; }
    public void setStationId(String stationId) { this.stationId = stationId; }

    public String getStationName() { return stationName; }
    public void setStationName(String stationName) { this.stationName = stationName; }

    public Location getLocation() { return location; }
    public void setLocation(Location location) { this.location = location; }

    public String getMonitorType() { return monitorType; }
    public void setMonitorType(String monitorType) { this.monitorType = monitorType; }

    public String getAreaType() { return areaType; }
    public void setAreaType(String areaType) { this.areaType = areaType; }

    public String getMeasureTime() { return measureTime; }
    public void setMeasureTime(String measureTime) { this.measureTime = measureTime; }

    public String getMeasurePerson() { return measurePerson; }
    public void setMeasurePerson(String measurePerson) { this.measurePerson = measurePerson; }

    public String getWeatherCondition() { return weatherCondition; }
    public void setWeatherCondition(String weatherCondition) { this.weatherCondition = weatherCondition; }

    public double getTemperature() { return temperature; }
    public void setTemperature(double temperature) { this.temperature = temperature; }

    public double getHumidity() { return humidity; }
    public void setHumidity(double humidity) { this.humidity = humidity; }

    public double getWindSpeed() { return windSpeed; }
    public void setWindSpeed(double windSpeed) { this.windSpeed = windSpeed; }

    public double getInstantaneousLevel() { return instantaneousLevel; }
    public void setInstantaneousLevel(double instantaneousLevel) { this.instantaneousLevel = instantaneousLevel; }

    public double getEquivalentLevel() { return equivalentLevel; }
    public void setEquivalentLevel(double equivalentLevel) { this.equivalentLevel = equivalentLevel; }

    public double getMaxLevel() { return maxLevel; }
    public void setMaxLevel(double maxLevel) { this.maxLevel = maxLevel; }

    public double getMinLevel() { return minLevel; }
    public void setMinLevel(double minLevel) { this.minLevel = minLevel; }

    public double getL10() { return l10; }
    public void setL10(double l10) { this.l10 = l10; }

    public double getL50() { return l50; }
    public void setL50(double l50) { this.l50 = l50; }

    public double getL90() { return l90; }
    public void setL90(double l90) { this.l90 = l90; }

    public double getLowFrequency() { return lowFrequency; }
    public void setLowFrequency(double lowFrequency) { this.lowFrequency = lowFrequency; }

    public double getMidFrequency() { return midFrequency; }
    public void setMidFrequency(double midFrequency) { this.midFrequency = midFrequency; }

    public double getHighFrequency() { return highFrequency; }
    public void setHighFrequency(double highFrequency) { this.highFrequency = highFrequency; }

    public double getDayTimeLevel() { return dayTimeLevel; }
    public void setDayTimeLevel(double dayTimeLevel) { this.dayTimeLevel = dayTimeLevel; }

    public double getNightTimeLevel() { return nightTimeLevel; }
    public void setNightTimeLevel(double nightTimeLevel) { this.nightTimeLevel = nightTimeLevel; }

    public double getDayNightLevel() { return dayNightLevel; }
    public void setDayNightLevel(double dayNightLevel) { this.dayNightLevel = dayNightLevel; }

    public String getNoiseLevel() { return noiseLevel; }
    public void setNoiseLevel(String noiseLevel) { this.noiseLevel = noiseLevel; }

    public String getNoiseDescription() { return noiseDescription; }
    public void setNoiseDescription(String noiseDescription) { this.noiseDescription = noiseDescription; }

    public boolean isExceedsStandard() { return exceedsStandard; }
    public void setExceedsStandard(boolean exceedsStandard) { this.exceedsStandard = exceedsStandard; }

    public String getApplicableStandard() { return applicableStandard; }
    public void setApplicableStandard(String applicableStandard) { this.applicableStandard = applicableStandard; }

    public double getStandardLimit() { return standardLimit; }
    public void setStandardLimit(double standardLimit) { this.standardLimit = standardLimit; }

    public double getExceedValue() { return exceedValue; }
    public void setExceedValue(double exceedValue) { this.exceedValue = exceedValue; }

    public String getPrimaryNoiseSource() { return primaryNoiseSource; }
    public void setPrimaryNoiseSource(String primaryNoiseSource) { this.primaryNoiseSource = primaryNoiseSource; }

    public String getNoiseCharacteristics() { return noiseCharacteristics; }
    public void setNoiseCharacteristics(String noiseCharacteristics) { this.noiseCharacteristics = noiseCharacteristics; }

    public String getImpactAssessment() { return impactAssessment; }
    public void setImpactAssessment(String impactAssessment) { this.impactAssessment = impactAssessment; }
}
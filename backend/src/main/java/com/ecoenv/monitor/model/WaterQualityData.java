package com.ecoenv.monitor.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;

@JsonIgnoreProperties(ignoreUnknown = true)
public class WaterQualityData {
    private String id;
    @JsonProperty("stationId")
    private String stationId;
    @JsonProperty("stationName")
    private String stationName;
    private Location location;
    private String waterType; // 水体类型
    private String waterSource; // 水源
    
    // 水质指标
    private double dissolvedOxygen; // 溶解氧 (mg/L)
    private double cod; // 化学需氧量 (mg/L)
    private double totalNitrogen; // 总氮 (mg/L)
    private double totalPhosphorus; // 总磷 (mg/L)
    private double ammoniaNitrogen; // 氨氮 (mg/L)
    private double ph; // pH值
    private double turbidity; // 浊度 (NTU)
    private double permanganateIndex; // 高锰酸盐指数 (mg/L)
    
    // 重金属指标
    private double lead; // 铅 (mg/L)
    private double mercury; // 汞 (mg/L)
    private double cadmium; // 镉 (mg/L)
    private double chromium; // 铬 (mg/L)
    
    // 细菌学指标
    private int totalColiform; // 总大肠菌群 (个/L)
    private int fecalColiform; // 粪大肠菌群 (个/L)
    
    // 水质等级和评价
    private String waterQualityLevel; // 水质等级 (I-V类)
    private String qualityDescription; // 质量描述
    private String suitableUse; // 适用用途
    
    // 监测信息
    private String monitorTime;
    private String monitorPerson;
    private String weatherCondition;
    private double waterTemperature;
    
    // 构造函数
    public WaterQualityData() {}

    // Getter 和 Setter 方法
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getStationId() { return stationId; }
    public void setStationId(String stationId) { this.stationId = stationId; }

    public String getStationName() { return stationName; }
    public void setStationName(String stationName) { this.stationName = stationName; }

    public Location getLocation() { return location; }
    public void setLocation(Location location) { this.location = location; }

    public String getWaterType() { return waterType; }
    public void setWaterType(String waterType) { this.waterType = waterType; }

    public String getWaterSource() { return waterSource; }
    public void setWaterSource(String waterSource) { this.waterSource = waterSource; }

    public double getDissolvedOxygen() { return dissolvedOxygen; }
    public void setDissolvedOxygen(double dissolvedOxygen) { this.dissolvedOxygen = dissolvedOxygen; }

    public double getCod() { return cod; }
    public void setCod(double cod) { this.cod = cod; }

    public double getTotalNitrogen() { return totalNitrogen; }
    public void setTotalNitrogen(double totalNitrogen) { this.totalNitrogen = totalNitrogen; }

    public double getTotalPhosphorus() { return totalPhosphorus; }
    public void setTotalPhosphorus(double totalPhosphorus) { this.totalPhosphorus = totalPhosphorus; }

    public double getAmmoniaNitrogen() { return ammoniaNitrogen; }
    public void setAmmoniaNitrogen(double ammoniaNitrogen) { this.ammoniaNitrogen = ammoniaNitrogen; }

    public double getPh() { return ph; }
    public void setPh(double ph) { this.ph = ph; }

    public double getTurbidity() { return turbidity; }
    public void setTurbidity(double turbidity) { this.turbidity = turbidity; }

    public double getPermanganateIndex() { return permanganateIndex; }
    public void setPermanganateIndex(double permanganateIndex) { this.permanganateIndex = permanganateIndex; }

    public double getLead() { return lead; }
    public void setLead(double lead) { this.lead = lead; }

    public double getMercury() { return mercury; }
    public void setMercury(double mercury) { this.mercury = mercury; }

    public double getCadmium() { return cadmium; }
    public void setCadmium(double cadmium) { this.cadmium = cadmium; }

    public double getChromium() { return chromium; }
    public void setChromium(double chromium) { this.chromium = chromium; }

    public int getTotalColiform() { return totalColiform; }
    public void setTotalColiform(int totalColiform) { this.totalColiform = totalColiform; }

    public int getFecalColiform() { return fecalColiform; }
    public void setFecalColiform(int fecalColiform) { this.fecalColiform = fecalColiform; }

    public String getWaterQualityLevel() { return waterQualityLevel; }
    public void setWaterQualityLevel(String waterQualityLevel) { this.waterQualityLevel = waterQualityLevel; }

    public String getQualityDescription() { return qualityDescription; }
    public void setQualityDescription(String qualityDescription) { this.qualityDescription = qualityDescription; }

    public String getSuitableUse() { return suitableUse; }
    public void setSuitableUse(String suitableUse) { this.suitableUse = suitableUse; }

    public String getMonitorTime() { return monitorTime; }
    public void setMonitorTime(String monitorTime) { this.monitorTime = monitorTime; }

    public String getMonitorPerson() { return monitorPerson; }
    public void setMonitorPerson(String monitorPerson) { this.monitorPerson = monitorPerson; }

    public String getWeatherCondition() { return weatherCondition; }
    public void setWeatherCondition(String weatherCondition) { this.weatherCondition = weatherCondition; }

    public double getWaterTemperature() { return waterTemperature; }
    public void setWaterTemperature(double waterTemperature) { this.waterTemperature = waterTemperature; }
}
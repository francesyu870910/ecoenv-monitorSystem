package com.ecoenv.monitor.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;

@JsonIgnoreProperties(ignoreUnknown = true)
public class CarbonSinkData {
    private String id;
    @JsonProperty("siteId")
    private String siteId;
    @JsonProperty("siteName")
    private String siteName;
    private Location location;
    
    // 调查基本信息
    private String ecosystemType; // 生态系统类型
    private double monitoringArea; // 监测面积 (公顷)
    private String monitorDate;
    private String monitorPerson;
    private String monitorMethod; // 监测方法
    
    // 植被碳储量
    private double abovegroundBiomass; // 地上生物量 (t/ha)
    private double belowgroundBiomass; // 地下生物量 (t/ha)
    private double deadWoodBiomass; // 枯木生物量 (t/ha)
    private double litterBiomass; // 凋落物生物量 (t/ha)
    private double vegetationCarbonStock; // 植被碳储量 (tC/ha)
    
    // 土壤碳储量
    private double soilCarbonContent; // 土壤有机碳含量 (%)
    private double soilBulkDensity; // 土壤容重 (g/cm³)
    private double soilDepth; // 土壤深度 (cm)
    private double soilCarbonStock; // 土壤碳储量 (tC/ha)
    
    // 总碳储量和碳汇
    private double totalCarbonStock; // 总碳储量 (tC/ha)
    private double annualCarbonSequestration; // 年碳汇量 (tC/ha/year)
    private double carbonSequestrationRate; // 碳汇速率 (tC/ha/day)
    
    // 生态系统特征
    private double forestCoverage; // 森林覆盖率 (%)
    private double averageTreeHeight; // 平均树高 (m)
    private double averageDbh; // 平均胸径 (cm)
    private int treeDensity; // 林木密度 (株/ha)
    
    // 环境因子
    private double annualPrecipitation; // 年降水量 (mm)
    private double averageTemperature; // 年平均气温 (°C)
    private String soilType; // 土壤类型
    private String climateZone; // 气候带
    
    // 碳汇评估
    private String carbonSinkLevel; // 碳汇等级
    private String carbonSinkDescription; // 碳汇能力描述
    private double co2EquivalentSequestration; // CO2当量固存量 (tCO2/ha/year)
    
    // 构造函数
    public CarbonSinkData() {}

    // Getter 和 Setter 方法
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getSiteId() { return siteId; }
    public void setSiteId(String siteId) { this.siteId = siteId; }

    public String getSiteName() { return siteName; }
    public void setSiteName(String siteName) { this.siteName = siteName; }

    public Location getLocation() { return location; }
    public void setLocation(Location location) { this.location = location; }

    public String getEcosystemType() { return ecosystemType; }
    public void setEcosystemType(String ecosystemType) { this.ecosystemType = ecosystemType; }

    public double getMonitoringArea() { return monitoringArea; }
    public void setMonitoringArea(double monitoringArea) { this.monitoringArea = monitoringArea; }

    public String getMonitorDate() { return monitorDate; }
    public void setMonitorDate(String monitorDate) { this.monitorDate = monitorDate; }

    public String getMonitorPerson() { return monitorPerson; }
    public void setMonitorPerson(String monitorPerson) { this.monitorPerson = monitorPerson; }

    public String getMonitorMethod() { return monitorMethod; }
    public void setMonitorMethod(String monitorMethod) { this.monitorMethod = monitorMethod; }

    public double getAbovegroundBiomass() { return abovegroundBiomass; }
    public void setAbovegroundBiomass(double abovegroundBiomass) { this.abovegroundBiomass = abovegroundBiomass; }

    public double getBelowgroundBiomass() { return belowgroundBiomass; }
    public void setBelowgroundBiomass(double belowgroundBiomass) { this.belowgroundBiomass = belowgroundBiomass; }

    public double getDeadWoodBiomass() { return deadWoodBiomass; }
    public void setDeadWoodBiomass(double deadWoodBiomass) { this.deadWoodBiomass = deadWoodBiomass; }

    public double getLitterBiomass() { return litterBiomass; }
    public void setLitterBiomass(double litterBiomass) { this.litterBiomass = litterBiomass; }

    public double getVegetationCarbonStock() { return vegetationCarbonStock; }
    public void setVegetationCarbonStock(double vegetationCarbonStock) { this.vegetationCarbonStock = vegetationCarbonStock; }

    public double getSoilCarbonContent() { return soilCarbonContent; }
    public void setSoilCarbonContent(double soilCarbonContent) { this.soilCarbonContent = soilCarbonContent; }

    public double getSoilBulkDensity() { return soilBulkDensity; }
    public void setSoilBulkDensity(double soilBulkDensity) { this.soilBulkDensity = soilBulkDensity; }

    public double getSoilDepth() { return soilDepth; }
    public void setSoilDepth(double soilDepth) { this.soilDepth = soilDepth; }

    public double getSoilCarbonStock() { return soilCarbonStock; }
    public void setSoilCarbonStock(double soilCarbonStock) { this.soilCarbonStock = soilCarbonStock; }

    public double getTotalCarbonStock() { return totalCarbonStock; }
    public void setTotalCarbonStock(double totalCarbonStock) { this.totalCarbonStock = totalCarbonStock; }

    public double getAnnualCarbonSequestration() { return annualCarbonSequestration; }
    public void setAnnualCarbonSequestration(double annualCarbonSequestration) { this.annualCarbonSequestration = annualCarbonSequestration; }

    public double getCarbonSequestrationRate() { return carbonSequestrationRate; }
    public void setCarbonSequestrationRate(double carbonSequestrationRate) { this.carbonSequestrationRate = carbonSequestrationRate; }

    public double getForestCoverage() { return forestCoverage; }
    public void setForestCoverage(double forestCoverage) { this.forestCoverage = forestCoverage; }

    public double getAverageTreeHeight() { return averageTreeHeight; }
    public void setAverageTreeHeight(double averageTreeHeight) { this.averageTreeHeight = averageTreeHeight; }

    public double getAverageDbh() { return averageDbh; }
    public void setAverageDbh(double averageDbh) { this.averageDbh = averageDbh; }

    public int getTreeDensity() { return treeDensity; }
    public void setTreeDensity(int treeDensity) { this.treeDensity = treeDensity; }

    public double getAnnualPrecipitation() { return annualPrecipitation; }
    public void setAnnualPrecipitation(double annualPrecipitation) { this.annualPrecipitation = annualPrecipitation; }

    public double getAverageTemperature() { return averageTemperature; }
    public void setAverageTemperature(double averageTemperature) { this.averageTemperature = averageTemperature; }

    public String getSoilType() { return soilType; }
    public void setSoilType(String soilType) { this.soilType = soilType; }

    public String getClimateZone() { return climateZone; }
    public void setClimateZone(String climateZone) { this.climateZone = climateZone; }

    public String getCarbonSinkLevel() { return carbonSinkLevel; }
    public void setCarbonSinkLevel(String carbonSinkLevel) { this.carbonSinkLevel = carbonSinkLevel; }

    public String getCarbonSinkDescription() { return carbonSinkDescription; }
    public void setCarbonSinkDescription(String carbonSinkDescription) { this.carbonSinkDescription = carbonSinkDescription; }

    public double getCo2EquivalentSequestration() { return co2EquivalentSequestration; }
    public void setCo2EquivalentSequestration(double co2EquivalentSequestration) { this.co2EquivalentSequestration = co2EquivalentSequestration; }
}
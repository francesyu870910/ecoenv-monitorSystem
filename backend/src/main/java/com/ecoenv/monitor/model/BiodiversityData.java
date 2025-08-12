package com.ecoenv.monitor.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

@JsonIgnoreProperties(ignoreUnknown = true)
public class BiodiversityData {
    private String id;
    @JsonProperty("surveyId")
    private String surveyId;
    @JsonProperty("surveyName")
    private String surveyName;
    private Location location;
    
    // 调查基本信息
    private String ecosystemType; // 生态系统类型
    private double surveyArea; // 调查面积 (平方公里)
    private String surveyDate;
    private String surveyPerson;
    private String surveyMethod; // 调查方法
    
    // 植物多样性
    private int totalPlantSpecies; // 植物总种数
    private int endemicPlantSpecies; // 特有植物种数
    private int threatenedPlantSpecies; // 受威胁植物种数
    private List<String> dominantPlantSpecies; // 优势植物种类
    
    // 动物多样性
    private int totalAnimalSpecies; // 动物总种数
    private int mammalsSpecies; // 哺乳动物种数
    private int birdsSpecies; // 鸟类种数
    private int reptilesSpecies; // 爬行动物种数
    private int amphibiansSpecies; // 两栖动物种数
    private int fishesSpecies; // 鱼类种数
    private int invertebratesSpecies; // 无脊椎动物种数
    private List<String> keyProtectedSpecies; // 重点保护物种
    
    // 生物多样性指数
    private double shannonIndex; // 香农多样性指数
    private double simpsonIndex; // 辛普森多样性指数
    private double evenness; // 均匀度指数
    private double richness; // 丰富度指数
    
    // 生态系统健康评估
    private String ecosystemHealthLevel; // 生态系统健康等级
    private String healthDescription; // 健康状况描述
    private double vegetationCoverage; // 植被覆盖率 (%)
    private double habitatQuality; // 栖息地质量指数
    
    // 威胁因素
    private List<String> threatFactors; // 威胁因素
    private String threatLevel; // 威胁等级
    private List<String> conservationMeasures; // 保护措施建议
    
    // 构造函数
    public BiodiversityData() {}

    // Getter 和 Setter 方法
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getSurveyId() { return surveyId; }
    public void setSurveyId(String surveyId) { this.surveyId = surveyId; }

    public String getSurveyName() { return surveyName; }
    public void setSurveyName(String surveyName) { this.surveyName = surveyName; }

    public Location getLocation() { return location; }
    public void setLocation(Location location) { this.location = location; }

    public String getEcosystemType() { return ecosystemType; }
    public void setEcosystemType(String ecosystemType) { this.ecosystemType = ecosystemType; }

    public double getSurveyArea() { return surveyArea; }
    public void setSurveyArea(double surveyArea) { this.surveyArea = surveyArea; }

    public String getSurveyDate() { return surveyDate; }
    public void setSurveyDate(String surveyDate) { this.surveyDate = surveyDate; }

    public String getSurveyPerson() { return surveyPerson; }
    public void setSurveyPerson(String surveyPerson) { this.surveyPerson = surveyPerson; }

    public String getSurveyMethod() { return surveyMethod; }
    public void setSurveyMethod(String surveyMethod) { this.surveyMethod = surveyMethod; }

    public int getTotalPlantSpecies() { return totalPlantSpecies; }
    public void setTotalPlantSpecies(int totalPlantSpecies) { this.totalPlantSpecies = totalPlantSpecies; }

    public int getEndemicPlantSpecies() { return endemicPlantSpecies; }
    public void setEndemicPlantSpecies(int endemicPlantSpecies) { this.endemicPlantSpecies = endemicPlantSpecies; }

    public int getThreatenedPlantSpecies() { return threatenedPlantSpecies; }
    public void setThreatenedPlantSpecies(int threatenedPlantSpecies) { this.threatenedPlantSpecies = threatenedPlantSpecies; }

    public List<String> getDominantPlantSpecies() { return dominantPlantSpecies; }
    public void setDominantPlantSpecies(List<String> dominantPlantSpecies) { this.dominantPlantSpecies = dominantPlantSpecies; }

    public int getTotalAnimalSpecies() { return totalAnimalSpecies; }
    public void setTotalAnimalSpecies(int totalAnimalSpecies) { this.totalAnimalSpecies = totalAnimalSpecies; }

    public int getMammalsSpecies() { return mammalsSpecies; }
    public void setMammalsSpecies(int mammalsSpecies) { this.mammalsSpecies = mammalsSpecies; }

    public int getBirdsSpecies() { return birdsSpecies; }
    public void setBirdsSpecies(int birdsSpecies) { this.birdsSpecies = birdsSpecies; }

    public int getReptilesSpecies() { return reptilesSpecies; }
    public void setReptilesSpecies(int reptilesSpecies) { this.reptilesSpecies = reptilesSpecies; }

    public int getAmphibiansSpecies() { return amphibiansSpecies; }
    public void setAmphibiansSpecies(int amphibiansSpecies) { this.amphibiansSpecies = amphibiansSpecies; }

    public int getFishesSpecies() { return fishesSpecies; }
    public void setFishesSpecies(int fishesSpecies) { this.fishesSpecies = fishesSpecies; }

    public int getInvertebratesSpecies() { return invertebratesSpecies; }
    public void setInvertebratesSpecies(int invertebratesSpecies) { this.invertebratesSpecies = invertebratesSpecies; }

    public List<String> getKeyProtectedSpecies() { return keyProtectedSpecies; }
    public void setKeyProtectedSpecies(List<String> keyProtectedSpecies) { this.keyProtectedSpecies = keyProtectedSpecies; }

    public double getShannonIndex() { return shannonIndex; }
    public void setShannonIndex(double shannonIndex) { this.shannonIndex = shannonIndex; }

    public double getSimpsonIndex() { return simpsonIndex; }
    public void setSimpsonIndex(double simpsonIndex) { this.simpsonIndex = simpsonIndex; }

    public double getEvenness() { return evenness; }
    public void setEvenness(double evenness) { this.evenness = evenness; }

    public double getRichness() { return richness; }
    public void setRichness(double richness) { this.richness = richness; }

    public String getEcosystemHealthLevel() { return ecosystemHealthLevel; }
    public void setEcosystemHealthLevel(String ecosystemHealthLevel) { this.ecosystemHealthLevel = ecosystemHealthLevel; }

    public String getHealthDescription() { return healthDescription; }
    public void setHealthDescription(String healthDescription) { this.healthDescription = healthDescription; }

    public double getVegetationCoverage() { return vegetationCoverage; }
    public void setVegetationCoverage(double vegetationCoverage) { this.vegetationCoverage = vegetationCoverage; }

    public double getHabitatQuality() { return habitatQuality; }
    public void setHabitatQuality(double habitatQuality) { this.habitatQuality = habitatQuality; }

    public List<String> getThreatFactors() { return threatFactors; }
    public void setThreatFactors(List<String> threatFactors) { this.threatFactors = threatFactors; }

    public String getThreatLevel() { return threatLevel; }
    public void setThreatLevel(String threatLevel) { this.threatLevel = threatLevel; }

    public List<String> getConservationMeasures() { return conservationMeasures; }
    public void setConservationMeasures(List<String> conservationMeasures) { this.conservationMeasures = conservationMeasures; }
}
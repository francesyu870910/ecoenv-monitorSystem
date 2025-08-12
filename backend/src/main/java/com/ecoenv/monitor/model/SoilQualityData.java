package com.ecoenv.monitor.model;

import com.fasterxml.jackson.annotation.JsonProperty;

public class SoilQualityData {
    private String id;
    @JsonProperty("siteId")
    private String siteId;
    @JsonProperty("siteName")
    private String siteName;
    private Location location;
    @JsonProperty("soilType")
    private String soilType;
    private double ph;
    @JsonProperty("organicMatter")
    private double organicMatter;
    @JsonProperty("totalNitrogen")
    private double totalNitrogen;
    @JsonProperty("availablePhosphorus")
    private double availablePhosphorus;
    @JsonProperty("availablePotassium")
    private double availablePotassium;
    @JsonProperty("heavyMetals")
    private HeavyMetals heavyMetals;
    @JsonProperty("soilMoisture")
    private double soilMoisture;
    @JsonProperty("soilTemperature")
    private double soilTemperature;
    private double conductivity;
    @JsonProperty("qualityLevel")
    private String qualityLevel;
    @JsonProperty("sampleDepth")
    private String sampleDepth;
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

    public static class HeavyMetals {
        private double lead;
        private double cadmium;
        private double mercury;
        private double arsenic;
        private double chromium;

        public double getLead() { return lead; }
        public void setLead(double lead) { this.lead = lead; }

        public double getCadmium() { return cadmium; }
        public void setCadmium(double cadmium) { this.cadmium = cadmium; }

        public double getMercury() { return mercury; }
        public void setMercury(double mercury) { this.mercury = mercury; }

        public double getArsenic() { return arsenic; }
        public void setArsenic(double arsenic) { this.arsenic = arsenic; }

        public double getChromium() { return chromium; }
        public void setChromium(double chromium) { this.chromium = chromium; }
    }

    public SoilQualityData() {}

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getSiteId() { return siteId; }
    public void setSiteId(String siteId) { this.siteId = siteId; }

    public String getSiteName() { return siteName; }
    public void setSiteName(String siteName) { this.siteName = siteName; }

    public Location getLocation() { return location; }
    public void setLocation(Location location) { this.location = location; }

    public String getSoilType() { return soilType; }
    public void setSoilType(String soilType) { this.soilType = soilType; }

    public double getPh() { return ph; }
    public void setPh(double ph) { this.ph = ph; }

    public double getOrganicMatter() { return organicMatter; }
    public void setOrganicMatter(double organicMatter) { this.organicMatter = organicMatter; }

    public double getTotalNitrogen() { return totalNitrogen; }
    public void setTotalNitrogen(double totalNitrogen) { this.totalNitrogen = totalNitrogen; }

    public double getAvailablePhosphorus() { return availablePhosphorus; }
    public void setAvailablePhosphorus(double availablePhosphorus) { this.availablePhosphorus = availablePhosphorus; }

    public double getAvailablePotassium() { return availablePotassium; }
    public void setAvailablePotassium(double availablePotassium) { this.availablePotassium = availablePotassium; }

    public HeavyMetals getHeavyMetals() { return heavyMetals; }
    public void setHeavyMetals(HeavyMetals heavyMetals) { this.heavyMetals = heavyMetals; }

    public double getSoilMoisture() { return soilMoisture; }
    public void setSoilMoisture(double soilMoisture) { this.soilMoisture = soilMoisture; }

    public double getSoilTemperature() { return soilTemperature; }
    public void setSoilTemperature(double soilTemperature) { this.soilTemperature = soilTemperature; }

    public double getConductivity() { return conductivity; }
    public void setConductivity(double conductivity) { this.conductivity = conductivity; }

    public String getQualityLevel() { return qualityLevel; }
    public void setQualityLevel(String qualityLevel) { this.qualityLevel = qualityLevel; }

    public String getSampleDepth() { return sampleDepth; }
    public void setSampleDepth(String sampleDepth) { this.sampleDepth = sampleDepth; }

    public String getMeasureTime() { return measureTime; }
    public void setMeasureTime(String measureTime) { this.measureTime = measureTime; }

    public String getCreatedAt() { return createdAt; }
    public void setCreatedAt(String createdAt) { this.createdAt = createdAt; }
}
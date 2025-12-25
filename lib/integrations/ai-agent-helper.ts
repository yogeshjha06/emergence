import { dataAggregator, type UnifiedEnergyData } from './data-aggregator'

export class AIAgentHelper {
  async getStructuredData(): Promise<string> {
    const data = await dataAggregator.fetchAll()
    return this.formatForLLM(data)
  }
  
  private formatForLLM(data: UnifiedEnergyData): string {
    const { regions, national, timestamp, errors } = data
    
    let output = `# India Energy Data Snapshot\n`
    output += `Timestamp: ${new Date(timestamp).toISOString()}\n\n`
    
    output += `## Regional Data\n`
    regions.forEach(r => {
      output += `\n### ${r.region}\n`
      output += `- Carbon Intensity: ${r.carbonIntensity ?? 'N/A'} gCO2/kWh\n`
      output += `- Carbon Trend: ${r.carbonTrend ?? 'N/A'}%\n`
      if (r.weather) {
        output += `- Temperature: ${r.weather.temperature}°C\n`
        output += `- Wind Speed: ${r.weather.windSpeed} km/h\n`
        output += `- Cloud Cover: ${r.weather.cloudCover}%\n`
        output += `- Solar Radiation: ${r.weather.solarRadiation} W/m²\n`
      }
    })
    
    output += `\n## National Aggregates\n`
    output += `- Total Renewable Capacity: ${national.totalRenewableCapacity ?? 'N/A'} MW\n`
    output += `- Total Renewable Potential: ${national.totalRenewablePotential ?? 'N/A'} MW\n`
    
    if (errors.length > 0) {
      output += `\n## Data Errors\n`
      errors.forEach(e => output += `- ${e}\n`)
    }
    
    return output
  }
  
  async getJSONForAgent(): Promise<UnifiedEnergyData> {
    return dataAggregator.fetchAll()
  }
  
  getSystemPrompt(): string {
    return `You are an India Power Stress Analysis AI Agent. You have access to real-time energy data including:
- Carbon intensity by region (IN-NO, IN-WE, IN-SO, IN-EA)
- Weather conditions affecting renewable generation
- Renewable energy capacity and potential
- Historical trends

Your role is to:
1. Identify power stress signals
2. Predict potential grid issues
3. Explain causes of stress (weather, demand, coal dependency)
4. Provide actionable insights

Use the provided data to answer questions about India's power grid status.`
  }
}

export const aiAgent = new AIAgentHelper()

// n8n Code Node: HubSpot Data Formatter (Run Once for All Items)
const leadData = $('Validity Routing Engine').first().json;
const aiRes = $('Qualifying Intelligence').first().json.output;
const strategyRes = $('Sales Strategist').first().json.output;

return [{
  json: {
    email: leadData.Email,
    firstname: leadData.Name,
    mobilephone: leadData.Phone,
    industry: aiRes.Industry || aiRes.industry || "N/A",
    lead_score: aiRes["Lead Score"] || aiRes.lead_score || "N/A",
    ai_insights: aiRes["AI Insight"] || aiRes.ai_insight || "N/A",
    sales_strategy: Array.isArray(strategyRes.strategy)
      ? strategyRes.strategy.join('\n\n')
      : (strategyRes.strategy || "No strategy")
  }
}];
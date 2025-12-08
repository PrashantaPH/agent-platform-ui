import type { Agent } from "../dto/types";

type PerformanceByRegionItem = {
  region: string;
  sales: number;
  commission: number;
};
  
export function buildPerformanceByRegion(agents: Agent[]): PerformanceByRegionItem[] {
  const byRegion = agents.reduce<Record<string, PerformanceByRegionItem>>(
    (acc, agent) => {
      const key = agent.region || 'Unknown';

      if (!acc[key]) {
        acc[key] = { region: key, sales: 0, commission: 0 };
      }
      acc[key].sales += agent.salesTarget || 0;
      acc[key].commission += agent.commission || 0;
      return acc;
    }, {}
  );
  return Object.values(byRegion);
}
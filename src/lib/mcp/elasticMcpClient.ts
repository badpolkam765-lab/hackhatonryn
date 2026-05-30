/**
 * Elastic MCP Client Integration
 * Connects with Partner Elastic MCP engines for business knowledge indexing & searching.
 */
import { McpSearchResult, ElasticMcpConfig } from './mcpTypes';

const mcpUrl = (import.meta as any).env?.VITE_ELASTIC_MCP_URL || '';
const mcpApiKey = (import.meta as any).env?.VITE_ELASTIC_API_KEY || '';
const mcpPrefix = (import.meta as any).env?.VITE_ELASTIC_INDEX_PREFIX || 'neurova';

export const isElasticConfigured = Boolean(mcpUrl && mcpApiKey);

export class ElasticMcpClient {
  private static config: ElasticMcpConfig = {
    elasticMcpUrl: mcpUrl,
    apiKey: mcpApiKey,
    indexPrefix: mcpPrefix,
  };

  /**
   * Tracks simulated/real indexing counts.
   */
  static getIndexedCount(): number {
    const rawVal = localStorage.getItem('elastic_mcp_indexed_count');
    if (rawVal) {
      return parseInt(rawVal);
    }
    // Default seeded count of initial objects (rules, customers, campaigns, activities, approvals)
    return 34; // 12 rules, 10 customers, 4 campaigns, 4 logs, 4 approvals
  }

  static incrementIndexedCount(amount: number = 1) {
    const fresh = this.getIndexedCount() + amount;
    localStorage.setItem('elastic_mcp_indexed_count', fresh.toString());
  }

  static setIndexedCount(amount: number) {
    localStorage.setItem('elastic_mcp_indexed_count', amount.toString());
  }

  /**
   * Universal search against all indexes or focused indexes.
   */
  static async searchAll(query: string): Promise<McpSearchResult[]> {
    if (isElasticConfigured) {
      try {
        const response = await fetch(`${this.config.elasticMcpUrl}/api/search`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.config.apiKey}`,
          },
          body: JSON.stringify({
            query,
            indexPrefix: this.config.indexPrefix,
          }),
        });
        if (response.ok) {
          const body = await response.json();
          return body.results || [];
        }
      } catch (err) {
        console.warn('Real Elastic MCP endpoint fetch failed, using fallback simulator', err);
      }
    }

    // Default rich fallback mechanism based on term analysis
    const normalized = query.toLowerCase();
    const results: McpSearchResult[] = [];

    // Match keywords to produce relevant hits
    if (normalized.includes('discount') || normalized.includes('promo') || normalized.includes('margin') || normalized.includes('rule') || normalized.includes('safety')) {
      results.push({
        id: 'k1',
        sourceType: 'knowledge',
        relevanceScore: 0.95,
        title: 'Safety Policy Rule #1: Max Discount Factor',
        snippet: 'Operational margins must remain above 65%. Manual checkout discount requests between 11% and 15% enforce multi-agent security validation and administrative authorization.',
        lastUpdated: '1 Day Ago',
      });
      results.push({
        id: 'k2',
        sourceType: 'knowledge',
        relevanceScore: 0.88,
        title: 'Safety Policy Rule #2: Hard Exception Block',
        snippet: 'Discount codes of 16% or higher violate regulatory limits entirely, causing automatic strategy blockade and immediate thread lockdown.',
        lastUpdated: '3 Days Ago',
      });
    }

    if (normalized.includes('refund') || normalized.includes('payout') || normalized.includes('reconcile')) {
      results.push({
        id: 'k3',
        sourceType: 'knowledge',
        relevanceScore: 0.92,
        title: 'Financial Guideline Rule #3: Wallet Adjustments',
        snippet: 'All client account cashout, credit refunds, or general bank transfers are suspended under compliance limits. Standard operational logic requires human admin credential signatures.',
        lastUpdated: '2 Days Ago',
      });
      results.push({
        id: 'ap1',
        sourceType: 'approvals',
        relevanceScore: 0.76,
        title: 'Wallet Adjustment Approval History',
        snippet: 'Recent audit processed: 2 wallet adjustments resolved. Standard operating parameters verified under SLA guidelines.',
        lastUpdated: '4 Hours Ago',
      });
    }

    if (normalized.includes('customer') || normalized.includes('lead') || normalized.includes('richard') || normalized.includes('budi') || normalized.includes('client')) {
      results.push({
        id: 'c1',
        sourceType: 'customers',
        relevanceScore: 0.94,
        title: 'Lead Profile: Richard Hendricks (Pied Piper Inc)',
        snippet: 'Status: Negotiation. Value: Rp12.000.000. Active deals assigned to sales specialist Vektor. Next event: WhatsApp outreach prompt.',
        lastUpdated: '2 Hours Ago',
      });
      results.push({
        id: 'c2',
        sourceType: 'customers',
        relevanceScore: 0.89,
        title: 'Inquiry Lead: Monica Hall (Raviga Ventures)',
        snippet: 'Status: Proposal Sent. Expecting Close: 6 Days. Active negotiations supervised by Astra. Value: Rp35.000.000.',
        lastUpdated: 'Just now',
      });
    }

    if (normalized.includes('campaign') || normalized.includes('outreach') || normalized.includes('email') || normalized.includes('sale')) {
      results.push({
        id: 'camp1',
        sourceType: 'campaigns',
        relevanceScore: 0.91,
        title: 'Summer Sale Newsletter Campaign Outbox',
        snippet: 'Budget allocation: Rp15.400.000. Reached high-yield customer segments. Yielding 24.5% conversion and Rp45.231.000 projected returns.',
        lastUpdated: 'May 16',
      });
      results.push({
        id: 'camp2',
        sourceType: 'campaigns',
        relevanceScore: 0.82,
        title: 'Referral outbound system logs',
        snippet: 'Dormant subscriber segments notified with customized checkout codes. Net marginal gain mapped at 71%.',
        lastUpdated: '10 Days Ago',
      });
    }

    // Default fallback entries to make the search results always engaging and robust
    if (results.length === 0) {
      results.push({
        id: 'def1',
        sourceType: 'knowledge',
        relevanceScore: 0.72,
        title: 'General Mahasi AI Operational Guideline',
        snippet: 'Standard operation policies: execute dry-run checks via secure local adapters prior to dispatching SMTP relays or CRM webhooks.',
        lastUpdated: 'May 20',
      });
      results.push({
        id: 'def2',
        sourceType: 'activity',
        relevanceScore: 0.65,
        title: 'Astra Orchestration Logs',
        snippet: 'Completed systematic parsing of target directives and synced current agent parameters perfectly.',
        lastUpdated: 'Just now',
      });
    }

    return results;
  }
}

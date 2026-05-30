/**
 * Mahasi AI Sandbox Integrations Adapters
 * Provides bulletproof simulation adapters for enterprise tools (Gmail, GSheets, Drive, Discord/WhatsApp CRM, Stripe API)
 * without performing real external REST requests, while updating activity logs and triggering security parameters.
 */

export interface SandboxAdapter {
  connect(): Promise<boolean>;
  disconnect(): Promise<boolean>;
  getStatus(): 'connected' | 'disconnected';
  testConnection(): Promise<{ success: boolean; message: string; latencyMs: number }>;
  executeAction(actionName: string, payload: any): Promise<{ success: boolean; data: any; logMessage: string }>;
  getActivityLogs(): Array<{ actionName: string; timestamp: string; details: string }>;
}

class BaseSandboxAdapter implements SandboxAdapter {
  protected status: 'connected' | 'disconnected';
  protected name: string;
  protected logs: Array<{ actionName: string; timestamp: string; details: string }> = [];

  constructor(name: string, initialStatus: 'connected' | 'disconnected' = 'connected') {
    this.name = name;
    this.status = initialStatus;
  }

  async connect(): Promise<boolean> {
    this.status = 'connected';
    this.logAction('Connect', 'Established secure SSL encrypted sandbox connection.');
    return true;
  }

  async disconnect(): Promise<boolean> {
    this.status = 'disconnected';
    this.logAction('Disconnect', 'Terminated sandbox link safely.');
    return true;
  }

  getStatus(): 'connected' | 'disconnected' {
    return this.status;
  }

  async testConnection(): Promise<{ success: boolean; message: string; latencyMs: number }> {
    if (this.status === 'disconnected') {
      return { success: false, message: 'Adapter is offline.', latencyMs: 0 };
    }
    const latency = 45 + Math.floor(Math.random() * 60);
    return {
      success: true,
      message: `${this.name} sandbox endpoint answered ping handshake successfully.`,
      latencyMs: latency
    };
  }

  protected logAction(actionName: string, details: string) {
    this.logs.unshift({
      actionName,
      timestamp: new Date().toLocaleTimeString(),
      details
    });
  }

  getActivityLogs() {
    return this.logs;
  }

  async executeAction(actionName: string, payload: any): Promise<{ success: boolean; data: any; logMessage: string }> {
    throw new Error('Method executeAction must be overridden by individual subclass.');
  }
}

/**
 * 1. Gmail Adapter
 */
export class GmailSandboxAdapter extends BaseSandboxAdapter {
  constructor() {
    super('Gmail & Google Calendar');
  }

  async executeAction(actionName: string, payload: any): Promise<any> {
    this.status = 'connected';
    if (actionName === 'draft email') {
      const details = `Drafted email to ${payload.to || 'recipient'} with subject: "${payload.subject || 'No Subject'}"`;
      this.logAction(actionName, details);
      return { success: true, data: { draftId: `g_dr_${Date.now()}` }, logMessage: details };
    }
    if (actionName === 'simulate send email') {
      const details = `Dispatched simulated outbound SMTP email via sandboxed router to: ${payload.to || 'recipient'}. Subject: "${payload.subject || 'Hi'}"`;
      this.logAction(actionName, details);
      return { success: true, data: { messageId: `g_msg_${Date.now()}` }, logMessage: details };
    }
    if (actionName === 'fetch mock inbox') {
      const details = 'Fetched 3 recent sandbox newsletter replies.';
      this.logAction(actionName, details);
      return {
        success: true,
        data: {
          emails: [
            { id: '1', from: 'mchen@acme.com', subject: 'Re: API pricing review', snippet: 'Can we schedule a call to review the discount structure tomorrow?' },
            { id: '2', from: 'budi@santoso.co.id', subject: 'Inquiring Summer Packs', snippet: 'I received the discount WhatsApp checkout voucher but is it applicable to 5 licenses?' }
          ]
        },
        logMessage: details
      };
    }
    return { success: false, error: 'Unknown Gmail action' };
  }
}

/**
 * 2. WhatsApp Business Adapter
 */
export class WhatsAppSandboxAdapter extends BaseSandboxAdapter {
  constructor() {
    super('WhatsApp Business CRM');
  }

  async executeAction(actionName: string, payload: any): Promise<any> {
    if (actionName === 'draft customer message') {
      const details = `Drafted WhatsApp template to customer: ${payload.customerPhone || 'phone'} with message body: "${payload.message || 'Template text'}"`;
      this.logAction(actionName, details);
      return { success: true, data: { templateId: `wa_tpl_${Date.now()}` }, logMessage: details };
    }
    if (actionName === 'simulate send message') {
      const details = `Simulated dispatch of WhatsApp text notification to ${payload.recipient || 'recipient'}. Body: "${payload.text || 'Notification'}"`;
      this.logAction(actionName, details);
      return { success: true, data: { messageId: `wa_msg_${Date.now()}` }, logMessage: details };
    }
    return { success: false, error: 'Unknown WhatsApp action' };
  }
}

/**
 * 3. Google Sheets Adapter
 */
export class SheetsSandboxAdapter extends BaseSandboxAdapter {
  constructor() {
    super('Google Sheets');
  }

  async executeAction(actionName: string, payload: any): Promise<any> {
    if (actionName === 'write report row') {
      const details = `Appended analytics report row inside Google Sheet spreadsheet "${payload.spreadsheet || 'Mahasi_AI_KPIs'}" on Tab "${payload.sheet || 'Overview'}"`;
      this.logAction(actionName, details);
      return { success: true, data: { rowRange: 'A45:E45' }, logMessage: details };
    }
    if (actionName === 'read mock sales data') {
      const details = 'Queried 12 recent rows from checkout spreadsheets.';
      this.logAction(actionName, details);
      return {
        success: true,
        data: {
          rows: [
            ['Richard Hendricks', '12,000,000', 'Negotiation'],
            ['Monica Hall', '35,000,000', 'Proposal Sent']
          ]
        },
        logMessage: details
      };
    }
    return { success: false, error: 'Unknown Sheets action' };
  }
}

/**
 * 4. Google Calendar Adapter
 */
export class CalendarSandboxAdapter extends BaseSandboxAdapter {
  constructor() {
    super('Google Calendar');
  }

  async executeAction(actionName: string, payload: any): Promise<any> {
    if (actionName === 'create mock meeting') {
      const details = `Slotted simulated Calendar meeting with "${payload.attendee || 'Stakeholder'}" on date: ${payload.date || 'Tomorrow 10:00 AM'}`;
      this.logAction(actionName, details);
      return { success: true, data: { eventId: `cal_evt_${Date.now()}` }, logMessage: details };
    }
    if (actionName === 'schedule follow-up') {
      const details = `Scheduled follow-up alarm for customer lead: ${payload.company || 'Pied Piper Inc'}`;
      this.logAction(actionName, details);
      return { success: true, data: { alarmId: `cal_al_${Date.now()}` }, logMessage: details };
    }
    return { success: false, error: 'Unknown Calendar action' };
  }
}

/**
 * 5. Stripe / Midtrans Payments Adapter
 */
export class PaymentSandboxAdapter extends BaseSandboxAdapter {
  constructor() {
    super('Stripe Checkout');
  }

  async executeAction(actionName: string, payload: any): Promise<any> {
    if (actionName === 'create mock invoice') {
      const details = `Generated new sandbox credit card invoice for client: ${payload.clientName || 'General Corp'} representing amount: Rp${(payload.amount || 100000).toLocaleString('id-ID')}`;
      this.logAction(actionName, details);
      return { success: true, data: { invoiceId: `stripe_inv_${Date.now()}` }, logMessage: details };
    }
    if (actionName === 'reconcile mock payment') {
      const details = `Dispatched webhook trigger: reconciled paid status logs for transaction: ${payload.transactionId || 'tx_9821'}`;
      this.logAction(actionName, details);
      return { success: true, data: { status: 'Reconciled' }, logMessage: details };
    }
    return { success: false, error: 'Unknown Payment action' };
  }
}

/**
 * 6. Google Drive Adapter
 */
export class DriveSandboxAdapter extends BaseSandboxAdapter {
  constructor() {
    super('Google Drive Cloud');
  }

  async executeAction(actionName: string, payload: any): Promise<any> {
    if (actionName === 'create report document') {
      const details = `Exported text summary report to Google Drive path: /Workspace/Analysis/Report_${payload.topic || 'monetization'}.docx`;
      this.logAction(actionName, details);
      return { success: true, data: { docId: `g_drive_doc_${Date.now()}` }, logMessage: details };
    }
    if (actionName === 'save generated business report') {
      const details = `Saved JSON business configurations inside encrypted Cloud bucket: "neurova-operator-backups"`;
      this.logAction(actionName, details);
      return { success: true, data: { fileUrl: `https://drive.google.com/sandbox/file_${Date.now()}` }, logMessage: details };
    }
    return { success: false, error: 'Unknown Drive action' };
  }
}

/**
 * Registry of all available adapters
 */
export const sandboxRegistry = {
  gmail: new GmailSandboxAdapter(),
  whatsapp: new WhatsAppSandboxAdapter(),
  sheets: new SheetsSandboxAdapter(),
  calendar: new CalendarSandboxAdapter(),
  payment: new PaymentSandboxAdapter(),
  drive: new DriveSandboxAdapter()
};

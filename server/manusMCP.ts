/**
 * INFINITY X AI - MANUS MCP INTEGRATION
 * Complete MCP Server Integration Module
 * 
 * Integrates with all available MCP servers:
 * - Stripe: Payment processing
 * - Playwright: Browser automation
 * - Gmail: Email operations
 * - Google Calendar: Calendar management
 */

import { MANUS_CONFIG } from '../shared/globalMetaSuite';

// ============================================================================
// MCP CLI WRAPPER
// ============================================================================

async function mcpCall(server: string, tool: string, input: Record<string, any>): Promise<any> {
  const { exec } = await import('child_process');
  const { promisify } = await import('util');
  const execAsync = promisify(exec);

  const command = `manus-mcp-cli tool call ${tool} --server ${server} --input '${JSON.stringify(input)}'`;
  
  try {
    const { stdout } = await execAsync(command, { maxBuffer: 10 * 1024 * 1024 });
    return JSON.parse(stdout);
  } catch (error: any) {
    console.error(`[MCP] Error calling ${server}.${tool}:`, error.message);
    throw error;
  }
}

async function mcpListTools(server: string): Promise<string[]> {
  const { exec } = await import('child_process');
  const { promisify } = await import('util');
  const execAsync = promisify(exec);

  const command = `manus-mcp-cli tool list --server ${server}`;
  
  try {
    const { stdout } = await execAsync(command);
    return stdout.split('\n').filter(Boolean);
  } catch (error: any) {
    console.error(`[MCP] Error listing tools for ${server}:`, error.message);
    return [];
  }
}

// ============================================================================
// STRIPE MCP CLIENT
// ============================================================================

export class StripeMCPClient {
  private server = 'stripe';

  // Customer Management
  async createCustomer(data: {
    email: string;
    name?: string;
    phone?: string;
    metadata?: Record<string, string>;
  }): Promise<any> {
    return mcpCall(this.server, 'create_customer', data);
  }

  async listCustomers(limit?: number): Promise<any[]> {
    return mcpCall(this.server, 'list_customers', { limit: limit || 100 });
  }

  async getCustomer(customerId: string): Promise<any> {
    return mcpCall(this.server, 'get_customer', { customer_id: customerId });
  }

  // Subscription Management
  async createSubscription(data: {
    customer_id: string;
    price_id: string;
    trial_days?: number;
  }): Promise<any> {
    return mcpCall(this.server, 'create_subscription', data);
  }

  async updateSubscription(subscriptionId: string, data: {
    price_id?: string;
    cancel_at_period_end?: boolean;
  }): Promise<any> {
    return mcpCall(this.server, 'update_subscription', { subscription_id: subscriptionId, ...data });
  }

  async cancelSubscription(subscriptionId: string, immediately?: boolean): Promise<any> {
    return mcpCall(this.server, 'cancel_subscription', { 
      subscription_id: subscriptionId,
      immediately: immediately || false,
    });
  }

  async listSubscriptions(customerId?: string): Promise<any[]> {
    return mcpCall(this.server, 'list_subscriptions', { customer_id: customerId });
  }

  // Payment Intent
  async createPaymentIntent(data: {
    amount: number;
    currency: string;
    customer_id?: string;
    metadata?: Record<string, string>;
  }): Promise<any> {
    return mcpCall(this.server, 'create_payment_intent', data);
  }

  // Refunds
  async processRefund(paymentIntentId: string, amount?: number): Promise<any> {
    return mcpCall(this.server, 'create_refund', { 
      payment_intent_id: paymentIntentId,
      amount,
    });
  }

  // Payment Links
  async createPaymentLink(data: {
    price_id: string;
    quantity?: number;
    after_completion_url?: string;
  }): Promise<any> {
    return mcpCall(this.server, 'create_payment_link', data);
  }

  // Products & Prices
  async createProduct(data: {
    name: string;
    description?: string;
    metadata?: Record<string, string>;
  }): Promise<any> {
    return mcpCall(this.server, 'create_product', data);
  }

  async createPrice(data: {
    product_id: string;
    unit_amount: number;
    currency: string;
    recurring?: { interval: 'day' | 'week' | 'month' | 'year' };
  }): Promise<any> {
    return mcpCall(this.server, 'create_price', data);
  }

  async listProducts(): Promise<any[]> {
    return mcpCall(this.server, 'list_products', {});
  }

  async listPrices(productId?: string): Promise<any[]> {
    return mcpCall(this.server, 'list_prices', { product_id: productId });
  }

  // Coupons
  async createCoupon(data: {
    percent_off?: number;
    amount_off?: number;
    currency?: string;
    duration: 'once' | 'repeating' | 'forever';
    duration_in_months?: number;
  }): Promise<any> {
    return mcpCall(this.server, 'create_coupon', data);
  }

  async listCoupons(): Promise<any[]> {
    return mcpCall(this.server, 'list_coupons', {});
  }

  // Invoices
  async createInvoice(customerId: string): Promise<any> {
    return mcpCall(this.server, 'create_invoice', { customer_id: customerId });
  }

  async createInvoiceItem(data: {
    customer_id: string;
    amount: number;
    currency: string;
    description?: string;
  }): Promise<any> {
    return mcpCall(this.server, 'create_invoice_item', data);
  }

  async listInvoices(customerId?: string): Promise<any[]> {
    return mcpCall(this.server, 'list_invoices', { customer_id: customerId });
  }

  // Disputes
  async listDisputes(): Promise<any[]> {
    return mcpCall(this.server, 'list_disputes', {});
  }

  // Balance
  async getBalance(): Promise<any> {
    return mcpCall(this.server, 'get_balance', {});
  }

  async getAccountInfo(): Promise<any> {
    return mcpCall(this.server, 'get_account', {});
  }
}

// ============================================================================
// PLAYWRIGHT MCP CLIENT
// ============================================================================

export class PlaywrightMCPClient {
  private server = 'playwright';

  async installBrowser(): Promise<void> {
    await mcpCall(this.server, 'browser_install', {});
  }

  async navigate(url: string): Promise<any> {
    return mcpCall(this.server, 'browser_navigate', { url });
  }

  async click(selector: string): Promise<void> {
    await mcpCall(this.server, 'browser_click', { selector });
  }

  async fill(selector: string, value: string): Promise<void> {
    await mcpCall(this.server, 'browser_fill', { selector, value });
  }

  async screenshot(path?: string): Promise<string> {
    const result = await mcpCall(this.server, 'browser_screenshot', { path });
    return result.path || result;
  }

  async evaluate(script: string): Promise<any> {
    return mcpCall(this.server, 'browser_evaluate', { script });
  }

  async waitForSelector(selector: string, timeout?: number): Promise<void> {
    await mcpCall(this.server, 'browser_wait_for_selector', { selector, timeout });
  }

  async getContent(): Promise<string> {
    const result = await mcpCall(this.server, 'browser_get_content', {});
    return result.content || result;
  }

  async type(selector: string, text: string): Promise<void> {
    await mcpCall(this.server, 'browser_type', { selector, text });
  }

  async select(selector: string, value: string): Promise<void> {
    await mcpCall(this.server, 'browser_select', { selector, value });
  }

  async hover(selector: string): Promise<void> {
    await mcpCall(this.server, 'browser_hover', { selector });
  }

  async scrollTo(selector: string): Promise<void> {
    await mcpCall(this.server, 'browser_scroll_to', { selector });
  }

  async close(): Promise<void> {
    await mcpCall(this.server, 'browser_close', {});
  }

  // High-level automation methods
  async automateLogin(url: string, credentials: { username: string; password: string; usernameSelector: string; passwordSelector: string; submitSelector: string }): Promise<boolean> {
    try {
      await this.navigate(url);
      await this.waitForSelector(credentials.usernameSelector);
      await this.fill(credentials.usernameSelector, credentials.username);
      await this.fill(credentials.passwordSelector, credentials.password);
      await this.click(credentials.submitSelector);
      return true;
    } catch (error) {
      console.error('[Playwright] Login automation failed:', error);
      return false;
    }
  }

  async scrapeData(url: string, selectors: Record<string, string>): Promise<Record<string, string>> {
    await this.navigate(url);
    const results: Record<string, string> = {};
    
    for (const [key, selector] of Object.entries(selectors)) {
      try {
        const value = await this.evaluate(`document.querySelector('${selector}')?.textContent || ''`);
        results[key] = value;
      } catch {
        results[key] = '';
      }
    }
    
    return results;
  }

  async fillForm(url: string, formData: Record<string, { selector: string; value: string }>): Promise<void> {
    await this.navigate(url);
    
    for (const [, field] of Object.entries(formData)) {
      await this.waitForSelector(field.selector);
      await this.fill(field.selector, field.value);
    }
  }
}

// ============================================================================
// GMAIL MCP CLIENT
// ============================================================================

export class GmailMCPClient {
  private server = 'gmail';

  async sendEmail(data: {
    to: string;
    subject: string;
    body: string;
    cc?: string;
    bcc?: string;
    html?: boolean;
  }): Promise<any> {
    return mcpCall(this.server, 'send_email', data);
  }

  async readEmails(query?: string, maxResults?: number): Promise<any[]> {
    return mcpCall(this.server, 'read_emails', { 
      query: query || '',
      max_results: maxResults || 10,
    });
  }

  async searchEmails(query: string): Promise<any[]> {
    return mcpCall(this.server, 'search_emails', { query });
  }

  async getEmail(messageId: string): Promise<any> {
    return mcpCall(this.server, 'get_email', { message_id: messageId });
  }

  async createLabel(name: string): Promise<any> {
    return mcpCall(this.server, 'create_label', { name });
  }

  async applyLabel(messageId: string, labelId: string): Promise<void> {
    await mcpCall(this.server, 'apply_label', { message_id: messageId, label_id: labelId });
  }

  async removeLabel(messageId: string, labelId: string): Promise<void> {
    await mcpCall(this.server, 'remove_label', { message_id: messageId, label_id: labelId });
  }

  async listLabels(): Promise<any[]> {
    return mcpCall(this.server, 'list_labels', {});
  }

  async deleteEmail(messageId: string): Promise<void> {
    await mcpCall(this.server, 'delete_email', { message_id: messageId });
  }

  async trashEmail(messageId: string): Promise<void> {
    await mcpCall(this.server, 'trash_email', { message_id: messageId });
  }

  async getAttachments(messageId: string): Promise<any[]> {
    return mcpCall(this.server, 'get_attachments', { message_id: messageId });
  }

  async downloadAttachment(messageId: string, attachmentId: string): Promise<any> {
    return mcpCall(this.server, 'download_attachment', { 
      message_id: messageId,
      attachment_id: attachmentId,
    });
  }

  // High-level email operations
  async processInbox(handler: (email: any) => Promise<void>): Promise<number> {
    const emails = await this.readEmails('is:unread', 50);
    let processed = 0;
    
    for (const email of emails) {
      try {
        await handler(email);
        processed++;
      } catch (error) {
        console.error(`[Gmail] Error processing email ${email.id}:`, error);
      }
    }
    
    return processed;
  }

  async sendBulkEmails(recipients: Array<{ to: string; subject: string; body: string }>): Promise<{ sent: number; failed: number }> {
    let sent = 0;
    let failed = 0;
    
    for (const email of recipients) {
      try {
        await this.sendEmail(email);
        sent++;
      } catch {
        failed++;
      }
    }
    
    return { sent, failed };
  }
}

// ============================================================================
// GOOGLE CALENDAR MCP CLIENT
// ============================================================================

export class GoogleCalendarMCPClient {
  private server = 'google-calendar';

  async createEvent(data: {
    summary: string;
    description?: string;
    start: string;
    end: string;
    location?: string;
    attendees?: string[];
    reminders?: { method: 'email' | 'popup'; minutes: number }[];
  }): Promise<any> {
    return mcpCall(this.server, 'create_event', data);
  }

  async updateEvent(eventId: string, data: {
    summary?: string;
    description?: string;
    start?: string;
    end?: string;
    location?: string;
  }): Promise<any> {
    return mcpCall(this.server, 'update_event', { event_id: eventId, ...data });
  }

  async deleteEvent(eventId: string): Promise<void> {
    await mcpCall(this.server, 'delete_event', { event_id: eventId });
  }

  async listEvents(timeMin?: string, timeMax?: string, maxResults?: number): Promise<any[]> {
    return mcpCall(this.server, 'list_events', {
      time_min: timeMin,
      time_max: timeMax,
      max_results: maxResults || 100,
    });
  }

  async getEvent(eventId: string): Promise<any> {
    return mcpCall(this.server, 'get_event', { event_id: eventId });
  }

  async checkAvailability(timeMin: string, timeMax: string): Promise<any> {
    return mcpCall(this.server, 'check_availability', { time_min: timeMin, time_max: timeMax });
  }

  async createRecurringEvent(data: {
    summary: string;
    start: string;
    end: string;
    recurrence: string; // RRULE format
    description?: string;
  }): Promise<any> {
    return mcpCall(this.server, 'create_recurring_event', data);
  }

  async listCalendars(): Promise<any[]> {
    return mcpCall(this.server, 'list_calendars', {});
  }

  // High-level calendar operations
  async scheduleAppointment(data: {
    title: string;
    duration: number; // minutes
    preferredTimes: string[]; // ISO date strings
    attendees?: string[];
  }): Promise<any> {
    // Find first available slot
    for (const preferredTime of data.preferredTimes) {
      const start = new Date(preferredTime);
      const end = new Date(start.getTime() + data.duration * 60000);
      
      const availability = await this.checkAvailability(
        start.toISOString(),
        end.toISOString()
      );
      
      if (availability.available) {
        return this.createEvent({
          summary: data.title,
          start: start.toISOString(),
          end: end.toISOString(),
          attendees: data.attendees,
        });
      }
    }
    
    throw new Error('No available time slots found');
  }

  async getUpcomingEvents(days: number = 7): Promise<any[]> {
    const now = new Date();
    const future = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
    
    return this.listEvents(now.toISOString(), future.toISOString());
  }
}

// ============================================================================
// UNIFIED MCP CLIENT
// ============================================================================

export class ManusMCPClient {
  public stripe: StripeMCPClient;
  public playwright: PlaywrightMCPClient;
  public gmail: GmailMCPClient;
  public calendar: GoogleCalendarMCPClient;

  constructor() {
    this.stripe = new StripeMCPClient();
    this.playwright = new PlaywrightMCPClient();
    this.gmail = new GmailMCPClient();
    this.calendar = new GoogleCalendarMCPClient();
  }

  async initialize(): Promise<void> {
    console.log('[ManusMCP] Initializing all MCP servers...');
    
    // List available tools for each server
    const servers = ['stripe', 'playwright', 'gmail', 'google-calendar'];
    
    for (const server of servers) {
      try {
        const tools = await mcpListTools(server);
        console.log(`[ManusMCP] ${server}: ${tools.length} tools available`);
      } catch (error) {
        console.warn(`[ManusMCP] ${server}: Not available or not configured`);
      }
    }

    // Install Playwright browser if needed
    try {
      await this.playwright.installBrowser();
      console.log('[ManusMCP] Playwright browser installed');
    } catch {
      console.warn('[ManusMCP] Playwright browser installation skipped');
    }

    console.log('[ManusMCP] All MCP servers initialized');
  }

  // Cross-service workflows
  async processLeadWithPayment(lead: {
    email: string;
    name: string;
    amount: number;
  }): Promise<{ customerId: string; paymentLink: string }> {
    // Create Stripe customer
    const customer = await this.stripe.createCustomer({
      email: lead.email,
      name: lead.name,
    });

    // Create payment link
    const product = await this.stripe.createProduct({
      name: `Service for ${lead.name}`,
    });

    const price = await this.stripe.createPrice({
      product_id: product.id,
      unit_amount: lead.amount * 100,
      currency: 'usd',
    });

    const paymentLink = await this.stripe.createPaymentLink({
      price_id: price.id,
    });

    // Send email with payment link
    await this.gmail.sendEmail({
      to: lead.email,
      subject: 'Your Payment Link',
      body: `Hello ${lead.name},\n\nPlease complete your payment using this link: ${paymentLink.url}\n\nThank you!`,
    });

    return {
      customerId: customer.id,
      paymentLink: paymentLink.url,
    };
  }

  async scheduleAndNotify(data: {
    title: string;
    start: string;
    end: string;
    attendees: string[];
  }): Promise<any> {
    // Create calendar event
    const event = await this.calendar.createEvent({
      summary: data.title,
      start: data.start,
      end: data.end,
      attendees: data.attendees,
    });

    // Send email notifications
    for (const attendee of data.attendees) {
      await this.gmail.sendEmail({
        to: attendee,
        subject: `Meeting Scheduled: ${data.title}`,
        body: `You have been invited to a meeting.\n\nTitle: ${data.title}\nStart: ${data.start}\nEnd: ${data.end}\n\nPlease add this to your calendar.`,
      });
    }

    return event;
  }

  async scrapeAndProcess(url: string, selectors: Record<string, string>, processor: (data: Record<string, string>) => Promise<void>): Promise<void> {
    const data = await this.playwright.scrapeData(url, selectors);
    await processor(data);
  }
}

// Export singleton instance
export const mcp = new ManusMCPClient();
export default mcp;

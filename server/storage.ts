import { type Email, type InsertEmail, type UpdateEmailPriority, type BulkUpdateEmails } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Email operations
  getAllEmails(): Promise<Email[]>;
  getEmailById(id: string): Promise<Email | undefined>;
  createEmail(email: InsertEmail): Promise<Email>;
  updateEmailPriority(update: UpdateEmailPriority): Promise<Email | undefined>;
  bulkUpdateEmails(update: BulkUpdateEmails): Promise<Email[]>;
  searchEmails(query: string): Promise<Email[]>;
  filterEmailsByPriority(priority: string): Promise<Email[]>;
  getEmailsByDateRange(startDate: Date, endDate: Date): Promise<Email[]>;
  
  // User operations (existing)
  getUser(id: string): Promise<any | undefined>;
  getUserByUsername(username: string): Promise<any | undefined>;
  createUser(user: any): Promise<any>;
}

export class MemStorage implements IStorage {
  private emails: Map<string, Email>;
  private users: Map<string, any>;

  constructor() {
    this.emails = new Map();
    this.users = new Map();
    this.seedMockEmails();
  }

  private seedMockEmails() {
    const mockEmails: InsertEmail[] = [
      {
        sender: "TechCrunch",
        subject: "Breaking: Major Tech Acquisition Announced - Industry Impact Analysis",
        preview: "This week's biggest story involves a $50B acquisition that will reshape the cloud computing landscape. Our analysis covers market implications, competitive responses, and what this means for...",
        category: "Technology",
        readTime: 4,
        priority: "high",
        isRead: 0,
      },
      {
        sender: "Morning Brew",
        subject: "Your Tuesday Market Briefing: Fed Meeting Results & Crypto Updates",
        preview: "Good morning! Here's what you need to know: Federal Reserve maintains current rates, Bitcoin hits new monthly high, and three startups you should watch this quarter...",
        category: "Finance",
        readTime: 6,
        priority: "medium",
        isRead: 0,
      },
      {
        sender: "Design Weekly",
        subject: "Week 47: AI Design Tools, Figma Updates, and Color Theory Deep Dive",
        preview: "This week we're exploring how AI is changing the design landscape, the latest Figma features that will boost your productivity, and a comprehensive guide to color psychology in UX...",
        category: "Design",
        readTime: 8,
        priority: "unassigned",
        isRead: 0,
      },
      {
        sender: "Harvard Business Review",
        subject: "The Future of Remote Work: 5 Trends Leaders Should Watch",
        preview: "As organizations continue to navigate the evolving workplace landscape, five key trends are emerging that will define the future of remote and hybrid work environments...",
        category: "Business",
        readTime: 12,
        priority: "low",
        isRead: 0,
      },
      {
        sender: "The Hustle",
        subject: "The Weird Business of Professional Wrestling's Financial Boom",
        preview: "From indie promotions to billion-dollar media deals, professional wrestling is experiencing unprecedented financial growth. Here's how the industry transformed from niche entertainment to...",
        category: "Entertainment",
        readTime: 7,
        priority: "unassigned",
        isRead: 0,
      },
      {
        sender: "Wired",
        subject: "Inside the Race to Build the World's Most Advanced AI Chip",
        preview: "Tech giants are investing billions in specialized processors to power the next generation of artificial intelligence. Here's an exclusive look at the cutting-edge facilities and breakthrough technologies...",
        category: "Technology",
        readTime: 10,
        priority: "high",
        isRead: 0,
      },
      {
        sender: "Fast Company",
        subject: "How This Startup is Revolutionizing Sustainable Packaging",
        preview: "Meet the company that's creating biodegradable alternatives to plastic packaging using agricultural waste. Their innovative approach could transform the $1 trillion packaging industry...",
        category: "Business",
        readTime: 5,
        priority: "medium",
        isRead: 1,
      },
      {
        sender: "Architectural Digest",
        subject: "2024's Most Innovative Smart Home Technologies",
        preview: "From AI-powered climate control to holographic displays, discover the cutting-edge technologies that are making homes more intelligent, efficient, and beautiful...",
        category: "Design",
        readTime: 9,
        priority: "low",
        isRead: 0,
      }
    ];

    mockEmails.forEach(email => {
      this.createEmail(email);
    });
  }

  async getAllEmails(): Promise<Email[]> {
    return Array.from(this.emails.values()).sort((a, b) => 
      new Date(b.receivedAt).getTime() - new Date(a.receivedAt).getTime()
    );
  }

  async getEmailById(id: string): Promise<Email | undefined> {
    return this.emails.get(id);
  }

  async createEmail(insertEmail: InsertEmail): Promise<Email> {
    const id = randomUUID();
    const email: Email = {
      ...insertEmail,
      id,
      priority: insertEmail.priority || "unassigned",
      isRead: insertEmail.isRead || 0,
      receivedAt: new Date(),
    };
    this.emails.set(id, email);
    return email;
  }

  async updateEmailPriority(update: UpdateEmailPriority): Promise<Email | undefined> {
    const email = this.emails.get(update.id);
    if (!email) return undefined;

    const updatedEmail: Email = {
      ...email,
      priority: update.priority,
    };
    this.emails.set(update.id, updatedEmail);
    return updatedEmail;
  }

  async bulkUpdateEmails(update: BulkUpdateEmails): Promise<Email[]> {
    const updatedEmails: Email[] = [];
    
    for (const id of update.ids) {
      const email = this.emails.get(id);
      if (email) {
        const updatedEmail: Email = {
          ...email,
          ...(update.priority !== undefined && { priority: update.priority }),
          ...(update.isRead !== undefined && { isRead: update.isRead ? 1 : 0 }),
        };
        this.emails.set(id, updatedEmail);
        updatedEmails.push(updatedEmail);
      }
    }
    
    return updatedEmails;
  }

  async searchEmails(query: string): Promise<Email[]> {
    const searchTerm = query.toLowerCase();
    const allEmails = await this.getAllEmails();
    
    return allEmails.filter(email => 
      email.sender.toLowerCase().includes(searchTerm) ||
      email.subject.toLowerCase().includes(searchTerm) ||
      email.preview.toLowerCase().includes(searchTerm) ||
      email.category.toLowerCase().includes(searchTerm)
    );
  }

  async filterEmailsByPriority(priority: string): Promise<Email[]> {
    const allEmails = await this.getAllEmails();
    if (priority === "all") return allEmails;
    
    return allEmails.filter(email => email.priority === priority);
  }

  async getEmailsByDateRange(startDate: Date, endDate: Date): Promise<Email[]> {
    const allEmails = await this.getAllEmails();
    
    return allEmails.filter(email => {
      const emailDate = new Date(email.receivedAt);
      return emailDate >= startDate && emailDate <= endDate;
    });
  }

  // Existing user methods
  async getUser(id: string): Promise<any | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<any | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: any): Promise<any> {
    const id = randomUUID();
    const user: any = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }
}

export const storage = new MemStorage();

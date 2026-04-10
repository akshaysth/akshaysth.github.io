export interface Tool {
  slug: string;
  name: string;
  description: string;
  tags: string[];
  featured?: boolean;
}

export const tools: Tool[] = [];

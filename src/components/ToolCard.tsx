import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Tool } from '@/data/tools';

interface ToolCardProps extends Tool {}

export function ToolCard({ name, description, tags, slug }: ToolCardProps) {
  return (
    <a href={`/tools/${slug}`} className="block group">
      <Card className="h-full transition-colors hover:border-accent">
        <CardHeader className="pb-2">
          <CardTitle className="text-base group-hover:text-accent transition-colors font-mono">
            {name}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-3">{description}</p>
          <div className="flex flex-wrap gap-1">
            {tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs font-mono">
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </a>
  );
}

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface PostCardProps {
  title: string;
  date: Date;
  description: string;
  tags: string[];
  slug: string;
}

export function PostCard({ title, date, description, tags, slug }: PostCardProps) {
  const formattedDate = date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <a href={`/blog/${slug}`} className="block group">
      <Card className="h-full transition-colors hover:border-accent">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono mb-1">
            {formattedDate}
          </div>
          <CardTitle className="text-base group-hover:text-accent transition-colors">
            {title}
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

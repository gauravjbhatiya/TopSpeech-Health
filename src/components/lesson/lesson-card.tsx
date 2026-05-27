import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";

type LessonCardProps = {
  title: string;
  subtitle: string;
  progress?: number;
};

export function LessonCard({ title, subtitle, progress = 0 }: LessonCardProps) {
  return (
    <Card variant="outlined" className="rounded-2xl! border-primary/15!">
      <CardContent className="flex flex-col gap-2 p-4!">
        <Typography variant="overline" color="primary" className="text-label!">
          Today&apos;s practice
        </Typography>
        <Typography variant="h3" component="h2">
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {subtitle}
        </Typography>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-primary/15">
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-300"
            style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
          />
        </div>
      </CardContent>
    </Card>
  );
}

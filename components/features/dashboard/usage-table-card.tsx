import { Badge } from "@ui/badge";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@ui/table";
import { GlassSectionCard } from "@ui-cards/glass-section-card";
import { COMPONENT_USAGE_ROWS } from "@data/tables";

export function UsageTableCard() {
  return (
    <GlassSectionCard
      title="Live Token Surface Coverage"
      description="Core components bound to styles/glass-customizer.css tokens"
    >
      <Table>
        <TableCaption>Static dataset sourced from @data/tables</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Component</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Surface Selector</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Renders</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {COMPONENT_USAGE_ROWS.map((row) => (
            <TableRow key={row.id}>
              <TableCell className="font-medium">{row.component}</TableCell>
              <TableCell>{row.category}</TableCell>
              <TableCell className="font-mono text-xs opacity-75">{row.surface}</TableCell>
              <TableCell>
                <Badge variant={row.status === "Beta" ? "outline" : "secondary"}>
                  {row.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right font-mono">{row.renders}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </GlassSectionCard>
  );
}

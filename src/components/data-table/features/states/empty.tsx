import { TableCell, TableRow } from "@/components/ui/table";
import { Database } from "lucide-react";

interface DataTableEmptyStateProps {
	title?: string;
	description?: string;
	colSpan?: number;
}

export function DataTableEmptyState({
	title = "No results",
	description = "No data matches your current filters.",
}: DataTableEmptyStateProps) {
	return (
		<div className="flex flex-col items-center justify-center gap-2 py-16 text-center">
			<div className="bg-muted flex size-12 items-center justify-center rounded-full">
				<Database className="text-muted-foreground size-5" />
			</div>
			<p className="text-sm font-medium">{title}</p>
			<p className="text-muted-foreground text-xs">{description}</p>
		</div>
	);
}

export function DataTableEmptyRow({ colSpan, children }: { colSpan: number; children?: React.ReactNode }) {
	return (
		<TableRow>
			<TableCell colSpan={colSpan} className="p-0">
				{children ?? <DataTableEmptyState />}
			</TableCell>
		</TableRow>
	);
}

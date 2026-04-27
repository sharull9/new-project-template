"use client";

import { useDataTableContext } from "@/components/data-table/core/context";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuCheckboxItem,
	DropdownMenuContent,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Settings2 } from "lucide-react";

export function DataTableColumnToggle() {
	"use no memo";
	// TanStack Table exposes a stable mutable table instance; compiler memoization can hide table state updates.
	const { table, state } = useDataTableContext();
	const { columnVisibility } = state;
	void columnVisibility;

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button variant="outline" size="sm" className="ml-auto hidden h-8 lg:flex">
					<Settings2 />
					View
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end" className="w-[150px]">
				<DropdownMenuLabel>Toggle columns</DropdownMenuLabel>
				<DropdownMenuSeparator />
				{table
					.getAllLeafColumns()
					.filter((col) => {
						const meta = col.columnDef.meta as { isUtilityColumn?: boolean } | undefined;
						return col.getCanHide() && !meta?.isUtilityColumn;
					})
					.map((col) => (
						<DropdownMenuCheckboxItem
							key={col.id}
							className="capitalize"
							checked={col.getIsVisible()}
							onCheckedChange={(value) => col.toggleVisibility(!!value)}
						>
							{col.id}
						</DropdownMenuCheckboxItem>
					))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}

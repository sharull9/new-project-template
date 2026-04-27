"use client";

import { useDataTableContext } from "@/components/data-table/core/context";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

interface DataTableSearchProps {
	value?: string;
	onChange?: (value: string) => void;
	placeholder?: string;
}

export function DataTableSearch({ value, onChange, placeholder = "Search..." }: DataTableSearchProps) {
	const { searchValue: contextValue, setSearchValue } = useDataTableContext();
	const displayValue = value ?? contextValue;

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const nextValue = e.target.value;

		if (onChange) {
			onChange(nextValue);
			return;
		}

		setSearchValue(nextValue);
	};

	return (
		<div className="relative">
			<Search className="text-muted-foreground absolute top-1/2 left-2.5 size-4 -translate-y-1/2" />
			<Input
				placeholder={placeholder}
				value={displayValue}
				onChange={handleChange}
				className="h-8 w-[200px] pl-8 lg:w-[280px]"
			/>
		</div>
	);
}

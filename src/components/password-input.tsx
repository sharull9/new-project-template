import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";
import { IconEye, IconEyeClosed } from "@tabler/icons-react";
import { useState } from "react";

type InputGroupInputProps = React.ComponentProps<typeof InputGroupInput>;

export function PasswordInput({ type: typeProp, ...props }: InputGroupInputProps) {
	const [type, setType] = useState<InputGroupInputProps["type"]>(typeProp || "password");
	return (
		<InputGroup>
			<InputGroupInput placeholder="********" {...props} type={type} />
			<InputGroupAddon align="inline-end">
				<InputGroupButton onClick={() => setType(type === "password" ? "text" : "password")}>
					{type === "password" ? <IconEye /> : <IconEyeClosed />}
				</InputGroupButton>
			</InputGroupAddon>
		</InputGroup>
	);
}

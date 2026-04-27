import { useState } from "react";

/**
 * A hook that supports both controlled and uncontrolled state patterns.
 *
 * Similar to how native inputs work:
 * - Controlled: state is driven by `value`
 * - Uncontrolled: state is managed internally via `defaultValue`
 *
 * @template T - The type of the state value
 *
 * @param options - Configuration object
 * @param options.value - Controlled value. If provided, the component becomes controlled.
 * @param options.defaultValue - Initial value for uncontrolled mode.
 * @param options.onChange - Callback fired whenever the state changes.
 *
 * @returns A tuple containing:
 * - state: The current value (controlled or internal)
 * - setState: Function to update the value
 *
 * @example
 * // Controlled usage
 * const [value, setValue] = useControllableState({
 *   value: props.value,
 *   onChange: props.onChange,
 * });
 *
 * @example
 * // Uncontrolled usage
 * const [value, setValue] = useControllableState({
 *   defaultValue: "hello",
 * });
 *
 * @example
 * // Mixed usage (controlled if value is passed, otherwise uncontrolled)
 * const [value, setValue] = useControllableState({
 *   value: props.value,
 *   defaultValue: "fallback",
 *   onChange: (v) => console.log(v),
 * });
 */
export function useControllableState<T>({
	value,
	defaultValue,
	onChange,
}: {
	value?: T;
	defaultValue?: T;
	onChange?: (value: T) => void;
}) {
	const [internal, setInternal] = useState(defaultValue);

	const isControlled = value !== undefined;
	const state = isControlled ? value : internal;

	/**
	 * Updates the state.
	 * - In controlled mode: only triggers `onChange`
	 * - In uncontrolled mode: updates internal state + triggers `onChange`
	 *
	 * @param next - The next state value
	 */
	const setState = (next: T) => {
		if (!isControlled) setInternal(next);
		onChange?.(next);
	};

	return [state, setState] as const;
}

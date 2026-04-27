export const handleError = (message: string, error: any) => {
	const responseErrorMessage =
		typeof error?.response?.data?.error === "string" ? error.response.data.error : "";
	const errorMessage = typeof error?.message === "string" ? error.message : "";
	const description = responseErrorMessage || errorMessage || "An unknown error occurred";

	return { message, description };
};

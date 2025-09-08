export interface APIResponse {
    status: "OK" | "ERROR",
    message?: string,
    data?: any,
    error?: ResError
};

interface ResError {
    code: number,
    message: string
}

export class ResponseHelper {
    /**
     * 
     * @param message 
     * @param data 
     * @returns Accepted response format, success, message, data
     */
    static Success<T>(message: string, data: T){
        return {
            success: true,
            message: message,
            data: data
        }
    }

    /**
     * 
     * @param message 
     * @param data 
     * @returns  A failed response
     */

    static Error<T>(message: string, data: T | null){
        return {
            success: false,
            message: message,
            data: data
        }
    }
}
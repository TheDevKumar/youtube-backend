class ApiError extends Error {
    constructor(
        statusCode,
        message = "Something went wrong",
        error = [],
        statck = ""
    ){
        super(message)
        this.statusCode = statusCode
        this.data = null
        this.error = error
        this.message = message
        this.success = false
        if(statck){
            this.stack = statck
        }
        else{
            Error.captureStackTrace(this , this.constructor)
        }
    }
}

export {ApiError}
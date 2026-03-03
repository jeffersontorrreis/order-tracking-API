class AppError {
    menssage: string
    statusCode: number

    constructor(menssage: string, statusCode: number = 400) {
        this.menssage = menssage
        this.statusCode = statusCode
    }
}

export { AppError }
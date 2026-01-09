export class InternalServerError extends Error{
    constructor(status, massage){
        super()
        this.status = status
        this.massage = massage
        this.name = "InternalServerError"
    }
}

export class BadRequesError extends Error{
    constructor(status, massage){
        super()
        this.status = status
        this.massage = massage
        this.name = "BadRequesError"
    }
}

export class NotFaountError extends Error{
    constructor(status, massage){
        super()
        this.status = status
        this.massage = massage
        this.name = "NotFaountError"
    }
}

export class ConflictError extends Error{
    constructor(status, massage){
        super()
        this.status = status
        this.massage = massage
        this.name = "ConflictError"
    }
}

export class ForBiddenError extends Error{
    constructor(status, massage){
        super()
        this.status = status
        this.massage = massage
        this.name = "ForBiddenError"
    }
}

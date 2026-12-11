import jwt from "jsonwebtoken"

const secret = "chave-jwt"

export const jwtService = {
    signToken: (
        payload: string | object | Buffer,
        expiration: jwt.SignOptions["expiresIn"],
    ) => {
        return jwt.sign(payload, secret, { expiresIn: expiration })
    },
}

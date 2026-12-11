import jwt, { SignOptions } from "jsonwebtoken"

const secret = "chave-jwt"

export const jwtService = {
    signToken: (payload: string | object | Buffer, expiration: string) => {
        return jwt.sign(payload, secret, {
            expiresIn: expiration as SignOptions["expiresIn"],
        })
    },
    verifyToken: (token: string, callbackfn: jwt.VerifyCallback) => {
        jwt.verify(token, secret, callbackfn)
    },
}

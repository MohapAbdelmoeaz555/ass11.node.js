import { hashSync,compareSync } from "bcrypt";

export const Hash=({plainText,salt_round}={})=>
{
    return hashSync(plainText,salt_round)
}

export const compares=({plainText,cipherText}={})=>
{
    return compareSync(plainText,cipherText)
}
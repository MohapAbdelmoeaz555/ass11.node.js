

export const responseSuccessfully=({res,status,message,data=undefined}={})=>
{
    return res.status(status).json({message:message,data})
}
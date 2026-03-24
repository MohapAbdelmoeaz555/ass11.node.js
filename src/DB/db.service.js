

export const create=async({model,data}={})=>
{
    return await model.create(data);
}


export const findOne=async({model,filter={},populate=[],select=""}={})=>
{
    return await model.findOne(filter).populate(populate).select(select);
}

export const find=async({model,filter={},option={}}={})=>
{
    let doc=model.find(filter)
    if(option.populate)
        doc.populate(option.populate);
    if(option.skip)
        doc.skip(option.skip);
    if(option.limit)
        doc.limit(option.limit);
    return await doc.exec();

}
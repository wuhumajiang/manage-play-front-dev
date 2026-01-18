import request from '@/utils/request.js'
// 查找评论
export const getMyComment=(params)=>{
    return request.get('/comment/list',{params:params})
}
// 查询场地的评论
export const getCommentByPlcaeIdService=(params)=>{
    return request.get('/comment/findComment',{params:params})
}

//修改评论的内容
export const changeCommentService=(commentData)=>{
    return request.put('/comment/update',commentData)
}
// 删除评论内容
export const deleteCommnentService=(params)=>{
    return request.delete('/comment/delete',{params:params})
}
// 填写评论内容
export const addCommentService=(commentData)=>{
    return request.post('/comment/add',commentData)
}
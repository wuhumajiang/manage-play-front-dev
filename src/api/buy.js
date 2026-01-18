import request from '@/utils/request.js'
// 修改我的预约的时间
export const changeTimeService=(buyData)=>{
    return request.post('/customerAction/updateTime',buyData)
}
// 取消预约
export const deleteBuyService=(params)=>{
    return request.delete('/customerAction/delete',{params:params})
}
// 获取我的购买历史
export const getRecordService=()=>{
    return request.get('/customerAction/getRecord')
}

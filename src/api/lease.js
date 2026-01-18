import request from '@/utils/request.js'
// 查找所有的租赁物品
export const getList=(params)=>{
    return request.get('/lease/list',{params:params})
}
// 商家端 ：查询我的所有物品
export const getMyLease=()=>{
    return request.get('/lease/getMyLease')
}
// 用户端:查找我的租赁物品
export const getBuyLease=()=>{
    return request.get('/mylease/getAll')
}
// 商家端：为我的场地添加租赁物品
export const addLeaseService=(LeaseData)=>{
    return request.post('/lease/add',LeaseData)
}
// 商家端：清空所有租赁物品
export const deleteAllLeaseService=(params)=>{
    return request.delete('/lease/deleteLeaseByPlaceId',{params:params})
}
// 商家端 租赁物品管理页面
export const ManagePlaceService=(params)=>{
    return request.get('/lease/ManageList',{params:params})
}
// 商家端：更新租赁物品
export const UpdateLease=(LeaseData)=>{
    return request.put('/lease/updateLease',LeaseData)
}
// 商家端：删除租赁物品
export const deleteLeaseService=(params)=>{
    return request.delete('/lease/deleteLease',{params:params})
}
// 顾客端 添加租赁物品
export const buyLeaseService=(LeaseData)=>{
    return request.patch('/mylease/add',LeaseData)
}
// 顾客端 取消租赁物品
export const deleteBuyLeaseService=(params)=>{
    return request.delete('/mylease/delete',{params:params})
}
// 商家端 查询顾客所租赁的物品
export const checkLeaseCertainService=(params)=>{
    return request.get('/lease/checkCertain',{params:params})
}
// 商家端 ：确认顾客已使用租赁物品
export const changeLeaseCertainService=(placeId,userId,goodsId)=>{
    return request.patch('/lease/changeCertain?placeId='+placeId+'&userId='+userId+'&goodsId='+goodsId)
}
// // 商家端 ：确认顾客已使用租赁物品
// export const changeLeaseCertainService=(params)=>{
//     return request.patch('/place/changeCertain',{params:params})
// }
import request from '@/utils/request.js'
import { useTokenStore } from '@/stores/token';
// 用户端：获取所有的场地信息
export const getAllPlace=(params)=>{
    // 获得在pinia中存储的token 并在调用接口时 token在登录时存储 在此处携带上token 实现token共享
    // const tokenStore=useTokenStore()
    // return request.get('/place/getAll',{headers:{'Authorization':tokenStore.token}})
    return request.get('/place/list',{params:params})
}
// 商家端：查询我的场地
export const getMyPlace=(params)=>{
    // 调用接口
    return request.get('/place/getMylist',{params:params})
}
// 用户端：查看我的预约
export const getMyBuy=()=>{
    return request.get('/customerAction/getAll')
}
//商家端 ：添加场地
export const add=(placeData)=>{
    return request.post('/place/PlaceAdd',placeData)
}
// 商家端 修改场地信息
export const alertPlaceMessage=(placeData)=>{
    return request.put('/place/updatePlace',placeData)
}
// 商家端 删除场地信息
export const deletePlaceService=(params)=>{
    return request.delete('/place/deletePlace',{params:params})
}
// 用户端 ：获取商品的详细信息
export const getPlaceDetailService=(params)=>{
    return request.get('/customerAction/getMessage',{params:params})
}

//顾客端 预约场地
export const addBuyService=(buyData)=>{
    return request.post('/customerAction/add',buyData)
}

// 收藏相关
// 用户端 :添加我的收藏
export const addCollectionService=(placeId)=>{
    return request.patch('/collect/add?placeId='+placeId)
}
// 用户端：查看我的收藏
export const getMyCollectionService=()=>{
    return request.get('/collect/getCollection')
}
// 顾客端: 移除我的收藏
export const deleteCollectionService=(params)=>{
    return request.delete('/collect/delete',{params:params})
}
//商家端 ：查询顾客是否有票
export const checkPlaceCertainService=(params)=>{
    return request.get('/place/certainPlace',{params:params})
}
// 商家端：使用票后修改状态
export const changePlaceCertainService=(placeId,userId)=>{
    return request.patch('/place/changeCertain?placeId='+placeId+'&'+'userId='+userId)
}
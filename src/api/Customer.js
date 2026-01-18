// 导入request.js请求工具
import request from '@/utils/request.js'
// 提供调用注册接口的函数
export const customerRegisterService=(registerData)=>{
    // 借助与urlSearchParams完成传递
    const params=new URLSearchParams()
    for(let key in registerData){
        params.append(key,registerData[key]);
    }
    return request.post('/customer/register',params);
}

// 提供登录接口函数
export const customerLogin=(loginData)=>{
    const params=new URLSearchParams();
    for(let key in loginData){
        params.append(key,loginData[key])
    }
    return request.post('/customer/login',params)
}
// 获取用户详细信息
export const CustomerInfoService=()=>{
    return request.get('/customer/Info')
}
// 修改个人信息
export const CustomerInfoUpdateService=(userInfoData)=>{
    return request.put('/customer/update',userInfoData)
}
// 修改头像
export const CustomerAvatarUpdateService =(avatarUrl)=>{
    return request.patch('/customer/upAvatar?avatar='+avatarUrl)
}
// 重置密码
export const userUpdatePasswordService = ({ old_password, new_password, re_password, token }) =>
  request.patch('/customer/upPassword', { old_password, new_password, re_password }, { headers: { Authorization: token } });

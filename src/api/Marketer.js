// 导入request.js请求工具
import request from '@/utils/request.js'
import { useTokenStore } from '@/stores/token';
// 提供调用注册接口的函数
export const marketerRegisterService=(registerData)=>{
    // 借助与urlSearchParams完成传递
    const params=new URLSearchParams()
    for(let key in registerData){
        params.append(key,registerData[key]);
    }
    return request.post('/marketer/register',params);
}

// 提供登录接口函数
export const marketerLogin=(loginData)=>{
    const params=new URLSearchParams();
    for(let key in loginData){
        params.append(key,loginData[key])
    }
    return request.post('/marketer/login',params)
}
// 获取用户详细信息
export const MarketersInfoService=()=>{
    return request.get('/marketer/Info')
}
// 修改个人详细信息
export const MarketerInfoUpdateService=(userInfoData)=>{
    return request.put('/marketer/update',userInfoData)
}
// 修改头像
export const MarketerAvatarUpdateService =(avatarUrl)=>{
    return request.patch('/customer/upAvatar?avatar='+avatarUrl)
}
// 修改密码
export const userUpdatePasswordService = ({ old_password, new_password, re_password, token }) =>
  request.patch('/customer/upPassword', { old_password, new_password, re_password }, { headers: { Authorization: token } });

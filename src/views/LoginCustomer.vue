<script setup>
import { User, Lock } from '@element-plus/icons-vue'
import { ref } from 'vue'
import { ElMessage } from 'element-plus';
//控制注册与登录表单的显示， 默认显示注册
const isRegister = ref(false)
// 定义数据模型
const registerData=ref({
    username:'',
    password:'',
    rePassword:''
})
// 校验密码的函数
const checkRePassword=(rule,value,callback)=>{
    if(value===''){
        callback(new Error('请再次输入密码'))
    }
    else if(value !==registerData.value.password){
        callback(new Error('请确保两次输入的密码一样'))
    }else{
        callback()
    }
}
// 定义表单校验规则
// trigger:'blur' 表示失焦后开始校验
const rules={
    username:[
        {required: true, message:'请输入账号', trigger: 'blur'},
        { min: 4, max: 30, message: '长度在 4 到 30 个字符', trigger: 'blur' }
    ],
    password:[
        {required: true, message:'请输入密码', trigger: 'blur'},
        { min: 4, max: 30, message: '长度在 4 到 30 个字符', trigger: 'blur' }
    ],
    rePassword:[
        {validator:checkRePassword,trigger:'blur'}
    ]
}
// 调用后台接口完成注册
import {customerRegisterService,customerLogin} from '@/api/Customer.js'
// 使用await 和async使数据同步
const register=async()=>{
    let result=await customerRegisterService(registerData.value);
    // if(result.code===0){
    //     // 成功了
    //     // alert(result.msg?result.msg:'登录成功')
    //     alert('注册成功')
    // }else{
    //     alert('注册失败')
    // }
    ElMessage.success(result.msg?result.msg:'注册成功')
}
import { useTokenStore } from '@/stores/token';
import {useRouter} from 'vue-router'
const router=useRouter()
const tokenStore=useTokenStore();
const login=async()=>{
    let result=await customerLogin(registerData.value);
    // if(result.code===0){
    //     alert('登录成功')
    // }
    // else{
    //     alert('请重新检测账号和密码')
    // }
    ElMessage.success(result.message?result.message:'登录成功')
    // 把得到的token存储到pinia中
    tokenStore.setToken(result.data)
    // 跳转到首页 路由完成跳转
    router.push('/customer/layout')
}
// 因为登录和注册共用一个数据集 所以 登录和注册之后清空数据 
const clearRegisterDate=()=>{
    registerData.value={
        // username:'',
        password:'',
        rePassword:''
    }
}
// 跳转到商家登录
const jumpMarketerLogin=()=>{
    router.push('/marketer/login')
}
// // 跳转到修改密码
// const jumpChangePassword=()=>{
//     router.push('/customer/upPassword')
// }

</script>

<template>
    <el-row class="login-page">
        <el-col :span="12" class="bg"></el-col>
        <el-col :span="6" :offset="3" class="form">
            <!-- 注册表单 -->
            <el-form ref="form" size="large" autocomplete="off" v-if="isRegister" :model="registerData":rules="rules">
                <el-form-item>
                    <h1>用户注册</h1>
                </el-form-item>
                <el-form-item prop="username">
                    <el-input :prefix-icon="User" placeholder="请输入用户名" v-model="registerData.username"></el-input>
                </el-form-item>
                <el-form-item prop="password">
                    <el-input :prefix-icon="Lock" type="password" placeholder="请输入密码" v-model="registerData.password"></el-input>
                </el-form-item>
                <el-form-item prop="rePassword">
                    <el-input :prefix-icon="Lock" type="password" placeholder="请输入再次密码" v-model="registerData.rePassword"></el-input>
                </el-form-item>
                <!-- 注册按钮 -->
                <el-form-item>
                    <el-button class="button" type="primary" auto-insert-space @click="register">
                        注册
                    </el-button>
                </el-form-item>
                <el-form-item class="flex">
                    <el-link type="info" :underline="false" @click="isRegister = false;clearRegisterDate">
                        ← 返回
                    </el-link>
                </el-form-item>
            </el-form>
            <!-- 登录表单 -->
            <el-form ref="form" size="large" autocomplete="off" v-else :model="registerData" :rules="rules">
                <el-form-item>
                    <h1>用户登录</h1>
                </el-form-item>
                <el-form-item prop="username">
                    <el-input :prefix-icon="User" placeholder="请输入用户名" v-model="registerData.username"></el-input>
                </el-form-item>
                <el-form-item prop="password">
                    <el-input name="password" :prefix-icon="Lock" type="password" placeholder="请输入密码" v-model="registerData.password"></el-input>
                </el-form-item>
                <!-- <el-form-item class="flex">
                    <div class="flex">
                        <el-checkbox>记住我</el-checkbox>
                        <el-link type="primary" :underline="false" @click="jumpChangePassword()">忘记密码？</el-link>
                    </div>
                </el-form-item> -->
                <!-- 登录按钮 -->
                <el-form-item>
                    <el-button class="button" type="primary" auto-insert-space @click="login">登录</el-button>
                </el-form-item>
                <el-form-item>
                    <el-button class="button" type="primary" auto-insert-space @click="jumpMarketerLogin">切换为商家登录</el-button>
                </el-form-item>
                <el-form-item class="flex">
                    <el-link type="info" :underline="false" @click="isRegister = true;clearRegisterDate">
                        注册 →
                    </el-link>
                </el-form-item>
            </el-form>
        </el-col>
    </el-row>
</template>

<style lang="scss" scoped>
/* 样式 */
.login-page {
    height: 100vh;
    background-color: #fff;

    .bg {
        background: url('@/assets/login_picture.png') no-repeat 60% center / 240px auto,
            url('@/assets/login_bg.jpg') no-repeat center / cover;
        border-radius: 0 20px 20px 0;
    }

    .form {
        display: flex;
        flex-direction: column;
        justify-content: center;
        user-select: none;

        .title {
            margin: 0 auto;
        }

        .button {
            width: 100%;
        }

        .flex {
            width: 100%;
            display: flex;
            justify-content: space-between;
        }
    }
}
</style>
<script setup>
import { ElMessage,ElMessageBox } from 'element-plus';
import {
    Management,
    Promotion,
    UserFilled,
    User,
    Crop,
    EditPen,
    SwitchButton,
    CaretBottom,
    ShoppingCartFull, 
    Goods,
    ChatDotSquare
} from '@element-plus/icons-vue'
import avatar from '@/assets/default.png'
import {MarketersInfoService} from '@/api/Marketer.js'
import useUserInfoStore from '@/stores/userInfo.js'
import { useTokenStore } from '@/stores/token.js'
const tokenStore=useTokenStore();
const MarketersInfoStore= useUserInfoStore();
// 调用函数，获取用户详细信息
const getMarketersInfo=async()=>{
    let result= await MarketersInfoService();
    // 把数据存储到pinia中
    MarketersInfoStore.setInfo(result.data);
}
getMarketersInfo()
import { useRouter } from 'vue-router';
const router=useRouter();
const handleCommand=(command)=>{
    if(command ==='logout'){
        ElMessageBox.confirm(
    '您确认要退出吗',
    'Warning',
    {
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      type: 'warning',
    }
  )
    .then(async() => {
        // 清空pinia
        tokenStore.removeToken()
        MarketersInfoStore.removeInfo()
        router.push('/marketer/login')
      ElMessage({
        type: 'success',
        message: '退出登录成功',
      })
    })
    .catch(() => {
      ElMessage({
        type: 'info',
        message: '取消退出登录',
      })
    })
    }else{
        router.push('/marketer/'+command)
    }
}
</script>

<template>
    <!-- element-plus中的容器 -->
    <el-container class="layout-container">
        <!-- 左侧菜单 -->
        <el-aside width="200px">
            <div class="el-aside__logo"></div>
            <!-- 菜单标签 -->
            <el-menu active-text-color="#ffd04b" background-color="#636161"  text-color="#fff"
                router>
                <el-menu-item index="/place/getMylist">
                    <el-icon>
                        <Management />
                    </el-icon>
                    <span>我的场地</span>
                </el-menu-item>
                <el-menu-item index="/lease/ManageList">
                    <el-icon>
                        <Promotion />
                    </el-icon>
                    <span>租赁物品管理</span>
                </el-menu-item>

                <el-sub-menu > 
                    <!-- 子菜单 -->
                    <template #title>
                        <el-icon>
                            <UserFilled />
                        </el-icon>
                        <span>个人中心</span>
                    </template>
                    <el-menu-item index="/marketer/Info">
                        <el-icon>
                            <User />
                        </el-icon>
                        <span>基本资料</span>
                    </el-menu-item>
                    <el-menu-item index="/marketer/upAvatar">
                        <el-icon>
                            <Crop />
                        </el-icon>
                        <span>更换头像</span>
                    </el-menu-item>
                    <el-menu-item index="/marketer/upPassword">
                        <el-icon>
                            <EditPen />
                        </el-icon>
                        <span>重置密码</span>
                    </el-menu-item>
                </el-sub-menu>
            </el-menu>
        </el-aside>
        <!-- 右侧主区域 -->
        <el-container>
            <!-- 头部区域 -->
            <el-header>
                <div>商家:<strong>{{MarketersInfoStore.info.nickname }}</strong></div>
                <el-dropdown placement="bottom-end" @command="handleCommand">
                    <span class="el-dropdown__box">
                        <el-avatar :src="MarketersInfoStore.info.avatar?MarketersInfoStore.info.avatar:avatar" />
                        <el-icon>
                            <CaretBottom />
                        </el-icon>
                    </span>
                    <template #dropdown>
                        <el-dropdown-menu>
                            <el-dropdown-item command="Info" :icon="User">基本资料</el-dropdown-item>
                            <el-dropdown-item command="upAvatar" :icon="Crop">更换头像</el-dropdown-item>
                            <el-dropdown-item command="upPassword" :icon="EditPen">重置密码</el-dropdown-item>
                            <el-dropdown-item command="logout" :icon="SwitchButton">退出登录</el-dropdown-item>
                        </el-dropdown-menu>
                    </template>
                </el-dropdown>
            </el-header>
            <!-- 中间区域 -->
            <el-main>
                <!-- <div style="width: 1260px; height: 570px;border: 1px solid red;">
                    内容展示区
                </div> -->
                <router-view></router-view>
            </el-main>
            <!-- 底部区域 -->
            <el-footer>信阳市娱乐场所管理系统管理员端 ©2024 Created by 张峻豪</el-footer>
        </el-container>
    </el-container>
</template>

<style lang="scss" scoped>
.layout-container {
    height: 100vh;

    .el-aside {
        background-color: #636161;

        &__logo {
            height: 120px;
            background: url('@/assets/picture_layout.png') no-repeat center / 120px auto;
        }

        .el-menu {
            border-right: none;
        }
    }

    .el-header {
        background-color: #fff;
        display: flex;
        align-items: center;
        justify-content: space-between;

        .el-dropdown__box {
            display: flex;
            align-items: center;

            .el-icon {
                color: #999;
                margin-left: 10px;
            }

            &:active,
            &:focus {
                outline: none;
            }
        }
    }

    .el-footer {
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 14px;
        color: #666;
    }
}
</style>
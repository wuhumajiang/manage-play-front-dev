<script setup>
import { ElMessage,ElMessageBox } from 'element-plus'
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
    ChatDotSquare,
    StarFilled
} from '@element-plus/icons-vue'
import avatar from '@/assets/default.png'
import {CustomerInfoService} from '@/api/Customer.js'
import useUserInfoStore from '@/stores/userInfo.js'
import { useTokenStore } from '@/stores/token.js'
const tokenStore=useTokenStore();
const CustomerInfoStore= useUserInfoStore();
// 调用函数，获取用户详细信息
const getCustomerInfo=async()=>{
    let result= await CustomerInfoService();
    // 把数据存储到pinia中
    CustomerInfoStore.setInfo(result.data);
}
getCustomerInfo()
// 条目被点击调用的函数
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
        CustomerInfoStore.removeInfo()
        router.push('/')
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
        router.push('/customer/'+command)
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
            <el-menu active-text-color="#ffd04b" background-color="#d7ea27"  text-color="#0b0707"
                router>
                <el-menu-item index="/place/list">
                    <el-icon>
                        <Management />
                    </el-icon>
                    <span>场所预约</span>
                </el-menu-item>
                <el-menu-item index="/lease/list">
                    <el-icon>
                        <Promotion />
                    </el-icon>
                    <span>租赁物品</span>
                </el-menu-item>
                <el-menu-item index="/customerAction/getAll">
                    <el-icon>
                        <ShoppingCartFull />
                    </el-icon>
                    <span>我的预约</span>
                </el-menu-item>
                <el-menu-item index="/customerAction/getRecord">
                    <el-icon>
                        <ShoppingCartFull />
                    </el-icon>
                    <span>预约记录</span>
                </el-menu-item>
                <el-menu-item index="/collect/getCollection">
                    <el-icon>
                        <StarFilled />
                    </el-icon>
                    <span>我的收藏</span>
                </el-menu-item>
                <el-menu-item index="/mylease/getAll">
                    <el-icon>
                        <Goods />
                    </el-icon>
                    <span>我的租赁物品</span>
                </el-menu-item>
                <el-menu-item index="/comment/list">
                    <el-icon>
                        <ChatDotSquare />
                    </el-icon>
                    <span>评论管理</span>
                </el-menu-item>
                
                <el-sub-menu > 
                    <!-- 子菜单 -->
                    <template #title>
                        <el-icon>
                            <UserFilled />
                        </el-icon>
                        <span>个人中心</span>
                    </template>
                    <el-menu-item index="/customer/Info">
                        <el-icon>
                            <User />
                        </el-icon>
                        <span>基本资料</span>
                    </el-menu-item>
                    <el-menu-item index="/customer/upAvatar">
                        <el-icon>
                            <Crop />
                        </el-icon>
                        <span>更换头像</span>
                    </el-menu-item>
                    <el-menu-item index="/customer/upPassword">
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
                <div>用户:<strong>{{CustomerInfoStore.info.nickname }}</strong></div>
                <el-dropdown placement="bottom-end" @command="handleCommand">
                    <span class="el-dropdown__box">
                        <el-avatar :src="CustomerInfoStore.info.avatar?CustomerInfoStore.info.avatar:avatar" />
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
            <el-footer>信阳市娱乐场所管理系统 ©2024 Created by 张峻豪</el-footer>
        </el-container>
    </el-container>
</template>

<style lang="scss" scoped>
.layout-container {
  height: 100vh;
  background-color: #121212; /* 主背景深黑色 */

  /* 左侧菜单 */
  .el-aside {
    background-color: #FFA500; /* 橙色侧边栏 */

    &__logo {
      height: 120px;
      background: url('@/assets/picture_layout.png') no-repeat center / 120px auto;
    }

    .el-menu {
      border-right: none;
      color: #fff; /* 菜单文字白色 */
    }

    /* 高亮的激活菜单 */
    .el-menu-item.is-active {
      color: #FFD700; /* 金黄色高亮 */
    }

    .el-menu-item {
      &:hover {
        color: #FFD700; /* 鼠标悬停高亮 */
      }

      .el-icon {
        color: #fff; /* 图标白色 */
      }
    }

    .el-sub-menu {
      .el-icon {
        color: #fff; /* 子菜单图标白色 */
      }
    }
  }

  /* 顶部 Header */
  .el-header {
    background-color: #1e1e1e; /* 深灰黑 */
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 20px;

    color: #fff; /* 文字白色 */

    .el-dropdown__box {
      display: flex;
      align-items: center;

      .el-icon {
        color: #FFD700; /* 下拉箭头金色 */
        margin-left: 10px;
      }

      &:active,
      &:focus {
        outline: none;
      }
    }
  }

  /* 主内容区域 */
  .el-main {
    background-color: #121212; /* 深黑背景 */
    color: #fff; /* 文字白色 */
  }

  /* 底部 Footer */
  .el-footer {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    color: #ccc; /* 灰色文字 */
    background-color: #1e1e1e;
  }

  /* 卡片、弹窗、抽屉统一深色风格 */
  .el-card {
    background-color: #1e1e1e;
    color: #fff;
  }

  .el-dialog__body {
    background-color: #1e1e1e;
    color: #fff;
  }

  .el-dialog__header {
    background-color: #1a1a1a;
    color: #fff;
  }

  .el-drawer__body {
    background-color: #1e1e1e;
    color: #fff;
  }

  /* 表单元素 */
  .el-input__inner,
  .el-select .el-input__inner {
    background-color: #2a2a2a;
    color: #fff;
  }

  .el-button {
    color: #fff; /* 按钮文字白色 */
  }

  /* 评论区域 */
  .comment-content {
    color: #fff;
  }

  .el-rate__item i {
    color: #f7b500; /* 星星黄色 */
  }

  .tag {
    background: #2a2a2a;
    color: #fff;
  }

  /* 总价和预约时长高亮 */
  .total-price {
    color: #FFD700; /* 金黄色 */
    font-weight: bold;
    margin-top: 10px;
  }

  .total-price .price {
    color: #FFD700;
    font-weight: bold;
  }
}
</style>
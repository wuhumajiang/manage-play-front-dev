import {createRouter,createWebHashHistory} from 'vue-router'
// 导入组件
import LoginCustomervue from "@/views/LoginCustomer.vue"
import CustomerLayout from "@/views/CustomerLayout.vue"
import LoginMarketers from '@/views/LoginMarketers.vue'
import MarketersLayout from '@/views/MarketersLayout.vue'
import CustomerAvatar from '@/views/Customer/CustomerAvatar.vue'
import CustomerInfo from '@/views/Customer/CustomerInfo.vue'
import CustomerResetPassword from '@/views/Customer/CustomerResetPassword.vue'
import PlaceGetAll from '@/views/Place/PlaceGetAll.vue'
import MyPlcae from '@/views/Place/MyPlace.vue'
import GetAllLease from "@/views/Lease/GetAllLease.vue";
import MyBuyPlace from "@/views/Place/MyBuyPlace.vue"
import MyLease from '@/views/Lease/MyLease.vue'
import MyComment from '@/views/Comment/MyComment.vue'
import MyLeaseManager from '@/views/Lease/MyLeaseManager.vue'
import Collect from "@/views/Collect/Collect.vue";
import BuyRecord from '@/views/Place/BuyRecord.vue'
import MarketerAvatar from '@/views/Marketer/MarketerAvatar.vue'
import MarketerInfo from '@/views/Marketer/MarketerInfo.vue'
import MarketerResetPassword from '@/views/Marketer/MarketerResetPassword.vue'
// 定义路由关系
const routes=[
    {path:'/',component: LoginCustomervue},          //redirect设置重定向 即默认页面
    {path:'/customer/layout',component: CustomerLayout,redirect:'/place/list',children:[
        {path:'/place/list',component:PlaceGetAll} ,//添加子路由
        {path:'/customer/Info',component:CustomerInfo},
        {path:'/lease/list',component:GetAllLease},
        {path:'/customer/upAvatar',component:CustomerAvatar},
        {path:'/customer/upPassword',component:CustomerResetPassword},
        {path:'/customerAction/getAll',component:MyBuyPlace},
        {path:'/mylease/getAll',component:MyLease},
        {path:'/comment/list',component:MyComment},
        {path:'/collect/getCollection',component:Collect},
        {path:'/customerAction/getRecord',component:BuyRecord}
    ]},
    {path:'/marketer/login',component: LoginMarketers},
    {path:'/marketer/layout',component:MarketersLayout,redirect:'/place/getMylist',children:[
        {path:'/place/getMylist',component:MyPlcae},
        {path:'/lease/ManageList',component:MyLeaseManager},
        {path:'/marketer/upAvatar',component:MarketerAvatar},
        {path:'/marketer/upPassword',component:MarketerResetPassword},
        {path:'/marketer/Info',component:MarketerInfo}
    ]}
]
// 创建路由
const router=createRouter({
    history:createWebHashHistory(),
    routes:routes
})
// 导出路由
export default router
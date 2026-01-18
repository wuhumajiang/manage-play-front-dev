<script setup>
import {ref} from 'vue'

// 控制弹窗
const DrawerVisible=ref(false)
const Lease=ref([{
    id:0,
    name:'',
    picture:'',
    placeName:'',
    price:0
}])
// 声明租赁物品所需要的内容
const LeaseModel=ref({
    goodsId:0,
    startTime:'',
    // endTime:'',
    goodsNumber:0
})
//用户端 租赁物品界面搜索需要的数据
const name=ref('')
const placename=ref('')
import {getList} from "@/api/lease.js";
// 用户端 查看所有租赁商品 并包含搜索功能
const getAll_Lease=async()=>{
    let params ={
        name:name.value?name.value:null,
        placename:placename.value?placename.value:null
    }
    let result=await getList(params);
    Lease.value=result.data;
}
getAll_Lease()
// 用户端： 租赁所需要的物品
import {buyLeaseService} from '@/api/lease.js'
import { ElMessage } from 'element-plus';
const showDrawer=(row)=>{
    LeaseModel.value.goodsId=row.id;
    DrawerVisible.value=true;
}
const buyLease=async()=>{
    let result=await buyLeaseService(LeaseModel.value);
    ElMessage.success('租赁成功');
    DrawerVisible.value=false;
}
</script>

<template>
    <el-card>
        物品名：
        <el-input v-model="name" placeholder="" style="width:20%">场地名</el-input>
        场地名：         
        <el-input v-model="placename" placeholder="" style="width:20%">场地名</el-input>
        <el-button type="primary" v-on:click="getAll_Lease">搜索</el-button>
    </el-card>
    <el-card class="page-container">
        <template #header>
            <div class="header">
                <span>所有的租赁物品</span>
            </div>
        </template>
        <el-table :data="Lease" style="width:100%" >
          <el-table-column label="图片" prop="picture" width="180">
            <template #default="scope">
                <el-image :src="scope.row.picture" fit="contain" class="avatar-container">
                </el-image>
              </template>
            </el-table-column>
          <el-table-column label="物品名" prop="name"/>
          <el-table-column label="名" prop="placeName"/>
          <el-table-column label="价格/h" prop="price"/>
          <el-table-column label="操作">
                <template #default="{row}">
                    <el-button :icon="Edit" type="primary" style="width:100px;" @click="showDrawer(row)">租赁</el-button>
                </template>
            </el-table-column>
        </el-table>
    </el-card>
    <el-drawer v-model="DrawerVisible">
        <div class="demo-datetime-picker">
            <div class="block">
              <span class="demonstration">开始时间:</span>
              <el-date-picker
                v-model="LeaseModel.startTime"
                type="datetime"
                value-format="YYYY-MM-DD HH:DD:MM"
                placeholder="Select date and time"
              />
            </div>
        </div>
        <br>
        <br/>
        租赁数量:<el-input-number v-model="LeaseModel.goodsNumber" :min="1" :max="10" @change="handleChange" />
        <el-button type="primary" @click="buyLease">确定</el-button>
    </el-drawer>
</template>
<style lang="scss" scoped>

</style>

<script setup>
import { ref } from 'vue';
import {getBuyLease} from '@/api/lease.js'
import cover from '@/assets/cover.jpg'
import { ElMessage } from 'element-plus';

const LeaseMessage=ref([
    {
    id:0,
    name:'',
    picture:'',
    placeName:'',
    price:0,
    startTime:'',
    endTime:''
    }
])
const get_BuyLease=async()=>{
    let result=await getBuyLease();
    LeaseMessage.value=result.data;
}
// 购买租赁物品
get_BuyLease()
// 取消租赁物品
import {deleteBuyLeaseService} from '@/api/lease.js'
const deleteBuyLease=async(row)=>{
    let params={
        goodsId:row.id
    }
    let result = await deleteBuyLeaseService(params);
    get_BuyLease()
    ElMessage.success('取消成功');
}
</script>
<template>
    <el-card class="page-container">
        <template #header>
            <div class="header">
                <span>我的租赁物品</span>
            </div>
        </template>
        <el-table :data="LeaseMessage" style="width:100%" >
                
                <el-table-column label="图片" prop="picture"  width="180">
                    <template #default="{row}">
                        <el-image :src="row.picture" fit="contain" class="avatar-container">
                        </el-image>
                    </template>
                    </el-table-column>
                <el-table-column label="物品名" prop="name"/>
                <el-table-column label="场地名" prop="placeName"/>
                <el-table-column label="价格/h" prop="price"/>
                <el-table-column label="开始时间" prop="startTime"/>
                <el-table-column label="结束时间" prop="endTime"/>
                <el-table-column label="操作">
                    <template #default="{row}">
                        <el-button :icon="Edit" type="primary" style="width:100px;" @click="deleteBuyLease(row)">取消租赁</el-button>
                    </template>
                </el-table-column>
                <template #empty>
                    <el-empty description="没有数据" />
                </template>
        </el-table>

    </el-card>

</template>

<style lang="scss" scoped>
</style>
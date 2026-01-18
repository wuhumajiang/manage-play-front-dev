<script setup>
import { ref } from 'vue';
import { getMyBuy} from '@/api/place.js'
import {ElMessageBox } from 'element-plus';
// 控制弹窗变量
const DrawerVisible=ref(false)
const startTime=ref('')
const endTime=ref('')
const placeMessages= ref([{
    id:0,
    name:'',
    miaoshu:'',
    picture:'',
    classify:'',
    state:'',
    price: 0,
    startTime:'',
    endTime:''
}])
// 声明修改时间弹窗的变量
const buyModel =ref({
    id:0,
    startTime:'',
    endTime:''
})
const get_MyPlace=async()=>{
    let result=await getMyBuy();
    placeMessages.value=result.data;
}
get_MyPlace()
// 展示修改时间的弹窗
const showDrawer=(row)=>{
    buyModel.value.placeId=row.id;
    DrawerVisible.value=true;

}
// 调用函数修改时间
import {changeTimeService,deleteBuyService} from '@/api/buy.js'
import { ElMessage } from 'element-plus';
const alertTime=async()=>{
    // console.log(buyModel.value);

    // console.log(params);
    let result=await changeTimeService(buyModel.value);
    ElMessage.success('修改时间成功');
    DrawerVisible.value=false;
    get_MyPlace()
}
// 调用函数取消预约
const deleteBuy=(row)=>{
    ElMessageBox.confirm(
    '您确定取消该预约吗',
    'Warning',
    {
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      type: 'warning',
    }
  )
    .then(async() => {
        let params={
        placeId:row.id
    }
    let result =await deleteBuyService(params)
    get_MyPlace()
      ElMessage({
        type: 'success',
        message: '取消成功',
      })
    })
    .catch(() => {
      ElMessage({
        type: 'info',
        message: 'Delete canceled',
      })
    })
}
</script>

<template>
    <el-card>
        <span>我的预约</span>
    </el-card>
    <el-table :data="placeMessages" width="100%">
      <el-table-column label="图片" prop="picture" width="180">
        <template #default="scope">
            <el-image :src="scope.row.picture" fit="contain" class="img">
            </el-image>
          </template>
      </el-table-column>
      <el-table-column label="场地名" prop="name"></el-table-column>
      <el-table-column label="场地分类" prop="classify"></el-table-column>
      <el-table-column label="价格/h" prop="price"></el-table-column>
      <el-table-column label="开始时间" prop="startTime" ></el-table-column>
      <el-table-column label="结束时间" prop="endTime" ></el-table-column>
      <el-table-column label="操作" class="button-container">
        <template #default="{row}">
            <el-button type="primary"  size="small" @click="showDrawer(row)">修改时间</el-button>
            <br>
            <el-button type="danger"  size="small" @click="deleteBuy(row)">取消预约</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-drawer v-model="DrawerVisible" title="时间选择器">
        <div class="demo-datetime-picker">
            <div class="block">
              <span class="demonstration">选择开始时间</span>
              <el-date-picker
                v-model="buyModel.startTime"
                type="datetime"
                value-format="YYYY-MM-DD HH:DD:MM"
                placeholder="Select date and time"
                
              />
            </div>
            <div class="block">
                <span class="demonstration">选择结束时间</span>
                <el-date-picker
                  v-model="buyModel.endTime"
                  type="datetime"
                  value-format="YYYY-MM-DD HH:DD:MM"
                  placeholder="Select date and time"
                  :shortcuts="shortcuts"
                />
              </div>
            </div>
            <el-button type="primary" @click="alertTime()">确定</el-button>
    </el-drawer>
</template>

<style lang="scss" scoped>
    .img{
        width: 100px;
    }
    
.button-container {
        overflow: auto; /* 避免浮动元素对父元素的影响 */
    }
   
    .left-btn {
        float: left;
    }  
    .right-btn{
        float: right;
    }
</style>
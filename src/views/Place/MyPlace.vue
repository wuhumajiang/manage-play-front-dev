<script setup>
import {
    Edit,
    Delete,
    Switch
} from '@element-plus/icons-vue'

import { ref } from 'vue'
// 控制修改和添加场地的弹窗
const visibleDrawer = ref(false)
// 控制添加租赁物品的弹窗
const LeasevisibleDrawer=ref(false)
// 控制查询是否预约场地的弹窗
const checkPlaceDialog=ref(false)
// 控制查询物品是否使用
const checkLeaseDialog=ref(false)
// 通过名称查询场地
const getPlaceByNameContent=ref('')
//文章列表数据模型
// 场地价格/h默认为0
const placeMessages = ref([{
    id: 0,
    name: '',
    miaoshu: '',
    picture: '',
    classify: '',
    state: '',
    price: 0
}])
const placeModel = ref({
    name: '',
    miaoshu: '',
    picture: '',
    classify: '',
    state: '',
    price: 0
})
// 声明添加租赁物品的信息
const LeaseModel = ref({
    name: '',
    miaoshu: '',
    picture: '',
    price: 0
})
// 弹窗标题
const title = ref('')
const state1=ref('营业中')
const state2=ref('休息中')
// 添加校验
const rules={
    name:[
        {required: true, message:'输入名称', trigger: 'blur'},
        { min: 1, max: 30, message: '长度在 1 到 30 个字符', trigger: 'blur' }
    ],
    picture:[
        {required: true, message:'请插入图片', trigger: 'blur'},
        { min: 1, message: '此为必选项', trigger: 'blur' }
    ],
    classify:[
        {required: true, message:'请选择分类', trigger: 'blur'},
        {min: 1,message:'此为必选项' ,trigger:'blur'}
    ],
    state:[
        {required: true, message:'请选择分类', trigger: 'blur'},
        {min: 1,message:'此为必选项' ,trigger:'blur'}
    ]
}
// 调用函数获取我的场地
import { getMyPlace } from '@/api/place.js'
const findMyPlace = async () => {
    let params={
        SearchName:getPlaceByNameContent.value
    }
    let result = await getMyPlace(params);
    placeMessages.value = result.data;
}

// 调用函数
findMyPlace()
// 导入token
import { useTokenStore } from '@/stores/token.js';
import { ElMessage, ElMessageBox } from 'element-plus';
const tokenStore = useTokenStore();
// 清空弹窗内容
const clear = () => {
    placeModel.value.name='';
    placeModel.value.miaoshu='';
    placeModel.value.picture='';
    placeModel.value.classify='';
    placeModel.value.state='';
    placeModel.value.price=0;
}

// 添加场地上传图片成功的回调函数
const uploadSuccess = result => {
    placeModel.value.picture = result.data;
    console.log(result.data);
}
// 添加租赁物品图片的回调函数
const LeaseuploadSuccess = result => {
    LeaseModel.value.picture = result.data;
    console.log(result.data);
}
// 添加场地
import { add } from '@/api/place.js';
const addPlace = async () => {
    let result = await add(placeModel.value)
    ElMessage.success(result.message ? result.message : '添加成功')
    visibleDrawer.value = false;
    // 刷新当前列表
    findMyPlace();
    clear();
}
// 修改场地信息
import { alertPlaceMessage } from '@/api/place.js'
const alert_PlaceMessage = async () => {
    let result = await alertPlaceMessage(placeModel.value)
    ElMessage.success('修改成功')
    visibleDrawer.value=false;
    // 刷新当前列表
    findMyPlace();
    clear()
}
// 用于修改场地内容时 在弹窗中显示内容
const show_drawer_Message = (row) => {
    // name: '',
    //     miaoshu: '',
    //     picture: '',
    //     classify: '',
    //     state: '',
    //     price: 0
    visibleDrawer.value = 'true';
    title.value = '编辑信息';
    placeModel.value.name=row.name;
    placeModel.value.miaoshu=row.miaoshu;
    placeModel.value.picture=row.picture;
    placeModel.value.classify=row.classify;
    placeModel.value.state=row.state;
    placeModel.value.price=row.price;
    // 拓展Id属性 用于指定修改场地信息
    placeModel.value.id=row.id;
}
// 删除场地
import {deletePlaceService} from '@/api/place.js'
const deletePlace=(row)=>{
    ElMessageBox.confirm(
    '您正在进行场地的删除,同时会清空所有的租赁物品',
    '温馨提示',
    {
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      type: 'warning',
    }
  )
    .then(async() => {
        let params={
        id:row.id
    }
    await deleteAllLease(params)
    let result= await deletePlaceService(params);
      ElMessage({
        type: 'success',
        message: '删除成功',
      })
      findMyPlace()
    })
    .catch(() => {
      ElMessage({
        type: 'info',
        message: '取消操作',
      })
    })
    let params={
        id:row.id
    }
}
// 添加租赁物品
import {addLeaseService} from '@/api/lease.js'
const addLease=async()=>{
    let result=await addLeaseService(LeaseModel.value);
    ElMessage.success(result.message?result.message: '添加物品成功');
    LeasevisibleDrawer.value=false;
    clearLeaseTanchuang();
}
// 添加租赁物品按钮函数
const show_drawer_Lease_Message=(row)=>{
    // name: '',
    // miaoshu: '',
    // picture: '',
    // price: ''
    LeasevisibleDrawer.value='true';
    LeaseModel.value.placeId=row.id;
}
// 清空添加租赁物品弹窗的内容
const clearLeaseTanchuang=()=>{
    LeaseModel.value=({
        name: '',
        miaoshu: '',
        picture: '',
        price: 0
    })
}
import {deleteAllLeaseService} from '@/api/lease.js'
// 清空所有的租赁物品
const deleteAllLease=async(row)=>{
//     ElMessageBox.confirm(
//     '您正在清空租赁物品，请确认',
//     'Warning',
//     {
//       confirmButtonText: '确认',
//       cancelButtonText: '取消',
//       type: 'warning',
//     }
//   )
//     .then(async() => {
//         let params={
//         placeId:row.id
//     }
//     let result=await deleteAllLeaseService(params);
//       ElMessage({
//         type: 'success',
//         message: '清空成功',
//       })
//     })
//     .catch(() => {
//       ElMessage({
//         type: 'info',
//         message: '取消操作',
//       })
//     })
    let params={
        placeId:row.id
    }
    let result=await deleteAllLeaseService(params);
    
}
// 切换状态的功能
const shiftState=async(row)=>{
    placeModel.value.name=row.name;
    placeModel.value.miaoshu=row.miaoshu;
    placeModel.value.picture=row.picture;
    placeModel.value.classify=row.classify;

    placeModel.value.state=row.state;
    placeModel.value.price=row.price;
    // 拓展Id属性 用于指定修改场地信息
    placeModel.value.id=row.id;
    if(row.state==='休息中'){
        placeModel.value.state='营业中'
    }
    if(row.state==='营业中'){
        placeModel.value.state='休息中';
    }
    let result=await alertPlaceMessage(placeModel.value);
    ElMessage.success('切换状态成功');
    findMyPlace();
}
// 获取顾客的预约信息
// 查询的顾客Id
// const userIdValue=ref(null)
const searchContent=ref({
    userId:0,
    placeId:0
})
const BuyPlcaeModels=ref([{
    userId:0,
    nickname:'',
    startTime:'',
    endTime:'',
    certain:''
}])
import {checkPlaceCertainService} from '@/api/place.js'

const showcheckPlaceDialog=(row)=>{
    searchContent.value.placeId=row.id;
    checkPlaceDialog.value=true;
    checkPlaceCertain()
}
const checkPlaceCertain=async()=>{
    let params={
        userId:searchContent.value.userId,
        placeId:searchContent.value.placeId
    }
    console.log(params);
    let result=await checkPlaceCertainService(params)
    BuyPlcaeModels.value=result.data;
}
// 切换审核状态
import { changePlaceCertainService } from "@/api/place.js";
const changePlaceCertain=async(row)=>{
    let result= await changePlaceCertainService(row.placeId,row.userId);
    ElMessage.success('已确认到场消费或超时销毁预约')
}
// 租赁物品查询与销毁预约
const LeaseSearchContent=ref({
    placeId:0,
    userId:0
})
const BuyLeaseModels=ref([{
    userId:0,
    goodsId:0,
    goodsName:'',
    startTime:'',
    endTime:'',
    goodsNumber:0,
    placeId:0
}])
import {checkLeaseCertainService} from '@/api/lease.js'
const showcheckLeaseDialog=(row)=>{
    LeaseSearchContent.value.placeId=row.id;
    checkLeaseDialog.value=true;
    checkLeaseCertain();
}
const checkLeaseCertain=async()=>{
    console.log(LeaseSearchContent.value);
    let params={
        userId:LeaseSearchContent.value.userId,
        placeId:LeaseSearchContent.value.placeId
    }
    let result=await checkLeaseCertainService(params)
    BuyLeaseModels.value=result.data;
    console.log(BuyLeaseModels);
}

import { changeLeaseCertainService } from "@/api/lease.js";
const changeLeaseCertain=async(row)=>{
    console.log(row.placeId);
    let result=await changeLeaseCertainService(row.placeId,row.userId,row.goodsId)
    ElMessage.success('已确认')
}
</script>
<template>
    <el-card class="page-container">
        <template #header>
            <div class="header">
                <span>我的场地</span>
                <div class="extre">
                    <el-button class="button1" type="primary" round="true"
                        @click="visibleDrawer = true; title = '添加场地'">添加场地</el-button>
                </div>
            </div>
        </template>
        <el-input v-model="getPlaceByNameContent" placeholder="输入要查询的场地名" style="width: 50%;"></el-input>
        <el-button type="primary" @click="findMyPlace">搜索</el-button>
        <el-table :data="placeMessages" style="width:100%">
            <el-table-column label="图片" prop="picture" width="180">
                <template #default="scope">
                    <el-image :src="scope.row.picture" fit="contain" class="avatar-container">
                    </el-image>
                </template>
            </el-table-column>
            <el-table-column label="场地名" prop="name" />
            <el-table-column label="描述" prop="miaoshu" width="150px"/>
            <el-table-column label="分类" prop="classify" />
            <el-table-column label="运营状态" prop="state">
                <template #default="{row}">
                    <div v-if="row.state === '营业中'" style="color: chartreuse;">{{ row.state }}</div>
                    <div v-else style="color: brown;">{{ row.state }}</div>
                </template>
            </el-table-column>
            <el-table-column label="价格/h" prop="price" />
            <el-table-column label="操作">
                <template #default="{ row }">
                    <div>
                        <el-button :icon="Switch" type="primary" style="width:150px;" @click="shiftState(row)">换状态</el-button>
                        <br>
                        <el-button :icon="Edit" type="info" style="width:150px;"
                            @click="show_drawer_Message(row)">编辑</el-button>
                        <br>
                        <el-button :icon="Delete" type="danger" style="width:150px;" @click="deletePlace(row)">删除</el-button>
                        <br>
                        <el-button :icon="Edit" type="primary" style="width:150px" @click="show_drawer_Lease_Message(row)">添加租赁物品</el-button>
                        <br>
                        <!-- <el-button :icon="Delete" type="danger" style="width:150px" @click="deleteAllLease(row)">清空所有租赁物品</el-button> -->
                    </div>
                </template>
            </el-table-column>
            <el-table-column label="操作">
                <template #default="{row}">
                    <div>
                        <el-button :icon="Edit" type="primary" style="width:150px" @click="showcheckPlaceDialog(row)">验票</el-button>
                        <br>
                        <el-button :icon="Edit" type="primary" style="width:150px" @click="showcheckLeaseDialog(row)">查看租赁物品</el-button>
                    </div>
                </template>
            </el-table-column>
        </el-table>
    </el-card>
    <!-- 抽屉 -->
    <el-drawer v-model="visibleDrawer" :title="title" direction="rtl" size="50%" >
        <!-- 场地 -->
        <el-form :model="placeModel":rules="rules" label-width="100px">
            <el-form-item label="场地名称" prop="name">
                <el-input v-model="placeModel.name" placeholder="请输入场地名称"></el-input>
            </el-form-item>
            <el-form-item label="场地描述" height="string" >
                <el-input v-model="placeModel.miaoshu" placeholder="描述信息" type="textarea" rows="10"></el-input>
            </el-form-item>
            <el-form-item label="价格/h" >
                <el-input v-model="placeModel.price" placeholder="请输入价格/h"></el-input>
            </el-form-item>
            <el-form-item label="场地图片" prop="picture">
                <el-upload class="avatar-uploader" :auto-upload="true" :show-file-list="false" action="/api/upload"
                    name="file" :headers="{ 'Authorization': tokenStore.token }" :on-success="uploadSuccess">
                    <img v-if="placeModel.picture" :src="placeModel.picture" class="avatar" />
                    <el-icon v-else class="avatar-uploader-icon">
                        <Plus />
                    </el-icon>
                </el-upload>
            </el-form-item>
            <el-form-item label="分类" prop="classify">
                <el-select placeholder="请选择" v-model="placeModel.classify" style="width:40%">
                    <el-option label="室外" value="室外"></el-option>
                    <el-option label="室内" value="室内"></el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="运营状态" prop="state">
                <el-select placeholder="请选择" v-model="placeModel.state" style="width:40%">
                    <el-option label="营业中" value="营业中"></el-option>
                    <el-option label="休息中" value="休息中"></el-option>
                </el-select>
            </el-form-item>
            <el-form-item>
                <el-button type="primary" @click="title == '添加场地' ? addPlace() : alert_PlaceMessage()">确定</el-button>
            </el-form-item>
        </el-form>
    </el-drawer>
    <!-- 为场地信息添加租赁物品的抽屉 -->
    <el-drawer v-model="LeasevisibleDrawer" :title="添加租赁物品" direction="rtl" size="50%">
        <!-- 场地 -->
        <el-form :model="LeaseModel":rules="rules" label-width="100px">
            <el-form-item label="物品名" prop="name">
                <el-input v-model="LeaseModel.name" placeholder="请输入物品名"></el-input>
            </el-form-item>
            
            <el-form-item label="物品描述" height="string">
                <el-input v-model="LeaseModel.miaoshu" placeholder="请输入物品描述" type="textarea" rows="10"></el-input>
            </el-form-item>
            <el-form-item label="物品价格/h" >
                <el-input v-model="LeaseModel.price" placeholder="请输入价格/h"></el-input>
            </el-form-item>
            <el-form-item label="物品图片" prop="picture">
                <el-upload class="avatar-uploader" :auto-upload="true" :show-file-list="false" action="/api/upload"
                    name="file" :headers="{ 'Authorization': tokenStore.token }" :on-success="LeaseuploadSuccess">
                    <img v-if="LeaseModel.picture" :src="LeaseModel.picture" class="avatar" />
                    <el-icon v-else class="avatar-uploader-icon">
                        <Plus />
                    </el-icon>
                </el-upload>
            </el-form-item>
            <el-form-item>
                <el-button type="primary" @click="addLease()">确定</el-button>
            </el-form-item>
        </el-form>
    </el-drawer>
    <el-dialog v-model="checkPlaceDialog" title="检查是否预约" width="500">
        <el-input v-model="searchContent.userId" placeholder="要查找的用户ID" style="width: 30%;"></el-input>
        <el-button type="primary" @click="checkPlaceCertain()">搜索</el-button>
        <el-table :data="BuyPlcaeModels">
          <el-table-column label="昵称" prop="nickname"></el-table-column>
          <el-table-column label="开始时间" prop="startTime"></el-table-column>
          <el-table-column label="结束时间" prop="endTime"></el-table-column>
          <el-table-column label="操作">
            <template #default="{row}"><el-button type="primary" @click="changePlaceCertain(row)">确认</el-button></template>
          </el-table-column>
        </el-table>
    </el-dialog>
    <el-dialog v-model="checkLeaseDialog" title="查询租赁的商品" width="500">
        <el-input v-model="LeaseSearchContent.userId" placeholder="要查找的用户ID" style="width: 30%;"></el-input>
        <el-button type="primary" @click="checkLeaseCertain()">搜索</el-button>
        <el-table :data="BuyLeaseModels">
          <el-table-column label="用户Id" prop="userId"></el-table-column>
          <!-- <el-table-column label="商品Id" prop="goodsId"></el-table-column> -->
          <el-table-column label="商品名" prop="goodsName"></el-table-column>
          <el-table-column label="开始时间" prop="startTime"></el-table-column>
          <el-table-column label="结束时间" prop="endTime"></el-table-column>
          <el-table-column label="数量" prop="goodsNumber"></el-table-column>
          <el-table-column label="操作">
            <template #default="{row}"><el-button type="primary" @click="changeLeaseCertain(row)">确认</el-button></template>
          </el-table-column>
        </el-table>
    </el-dialog>
</template>
<style lang="scss" scoped>
.page-container {
    min-height: 100%;
    box-sizing: border-box;

    .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
    }

}

/* 抽屉样式 */
.avatar-uploader {
    :deep() {
        .avatar {
            width: 178px;
            height: 178px;
            display: block;
        }

        .el-upload {
            border: 1px dashed var(--el-border-color);
            border-radius: 6px;
            cursor: pointer;
            position: relative;
            overflow: hidden;
            transition: var(--el-transition-duration-fast);
        }

        .el-upload:hover {
            border-color: var(--el-color-primary);
        }

        .el-icon.avatar-uploader-icon {
            font-size: 28px;
            color: #8c939d;
            width: 178px;
            height: 178px;
            text-align: center;
        }
    }
}

.editor {
    width: 100%;

    :deep(.ql-editor) {
        min-height: 200px;
    }
}
</style>
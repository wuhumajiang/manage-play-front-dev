<script setup>
import { ref } from 'vue';
import {ManagePlaceService,UpdateLease,deleteLeaseService} from '@/api/lease.js'
import {Edit,Remove} from '@element-plus/icons-vue'
import { useTokenStore } from '@/stores/token.js';
import { ElMessageBox ,ElMessage} from 'element-plus'; 

const tokenStore=useTokenStore()
const Lease=ref([{
    id:0,
    name:'',
    miaoshu:'',
    picture:'',
    placeName:'',
    price:0
}])
// 声明弹窗所属的数据
const LeaseModel=ref({
    name:'',
    miaoshu:'',
    picture:'',
    placename:'',
    price: 0
})
// 清空弹窗的内容
const clear = () => {
    LeaseModel.value.name='';
    LeaseModel.value.miaoshu='';
    LeaseModel.value.picture='';
    LeaseModel.value.price=0;
}
// 添加校验规则
const rules={
    name:[
        {required: true, message:'输入名称', trigger: 'blur'},
        { min: 1, max: 30, message: '长度在 1 到 30 个字符', trigger: 'blur' }
    ],
    picture:[
        {required: true, message:'请插入图片', trigger: 'blur'},
        { min: 1, message: '此为必选项', trigger: 'blur' }
    ]
}
// 控制弹窗
const LeasevisibleDrawer=ref(false)
//搜索租赁物品的内容
const placename=ref('')
const name=ref('')
// 添加图片的回调函数
const LeaseuploadSuccess = result => {
    LeaseModel.value.picture = result.data;
    console.log(result.data);
}
// 调用api中的函数获取数据
const ManagePlaceList=async()=>{
    let params={
        placename:placename.value?placename.value:null,
        name: name.value?name.value:null
    }
    let result=await ManagePlaceService(params);
    Lease.value=result.data;
}
ManagePlaceList()
// 调用api修改租赁物品的内容
const update=async()=>{
    let result =await UpdateLease(LeaseModel.value)
    // 关闭弹窗
    LeasevisibleDrawer.value=false;
    clear()
    // 刷新内容
    ManagePlaceList()
}
// 获取物品的内容放在抽屉组件
const showLeaseMessage=(row)=>{
    LeasevisibleDrawer.value=true;
    LeaseModel.value.id=row.id;
    LeaseModel.value.name=row.name;
    LeaseModel.value.miaoshu=row.miaoshu;
    LeaseModel.value.picture=row.picture;
    LeaseModel.value.price=row.price;
}
// 调用api中的删除方法
const deleteLease=(row)=>{
    ElMessageBox.confirm(
    '您确定要移除该物品吗',
    'Warning',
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
        let result=await deleteLeaseService(params);
        ManagePlaceList()
      ElMessage({
        type: 'success',
        message: '移除成功',
      })
    })
    .catch(() => {
      ElMessage({
        type: 'info',
        message: '取消操作',
      })
    })
}
</script>

<template>
    <el-card class="page-container">
        <template #header>
            <div class="header">
                <span>我场地的租赁物品</span>
            </div>
        </template>
        <el-card>
            场地名: 
            <el-input v-model="placename" placeholder="请输入要搜索场地名" style="width:30%"></el-input>
            物品名:
            <el-input v-model="name" placeholder="请输入要搜索的物品名" style="width:30%"></el-input>
            <el-button type="primary" @click="ManagePlaceList">搜索</el-button>
        </el-card>
        <el-table :data="Lease" style="width:100%" >
        <el-table-column label="物品id" prop="id"/>
        <el-table-column label="图片" prop="picture" width="180">
            <template #default="scope">
                <el-image :src="scope.row.picture" fit="contain" class="avatar-container">
                </el-image>
            </template>
            </el-table-column>
        <el-table-column label="物品名" prop="name"/>
        <el-table-column label="描述" prop="miaoshu"/>
        <el-table-column label="场地名" prop="placeName"/>
        <el-table-column label="价格/h" prop="price"/>
        <el-table-column label="操作" class="left-right">
            <template #default="{ row }">
                <el-button :icon="Edit" type="primary" style="width:30%;" @click="showLeaseMessage(row)">修改</el-button>
                <el-button :icon="Remove" type="danger" style="width:30%" @click="deleteLease(row)">移除</el-button>
            </template>
        </el-table-column>
        </el-table>
    </el-card>
    <el-drawer v-model="LeasevisibleDrawer" :title="修改租赁物品" direction="rtl" size="50%">
        <!-- 租赁物品 -->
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
                <el-button type="primary" @click="update()">确定</el-button>
            </el-form-item>
        </el-form>
    </el-drawer>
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
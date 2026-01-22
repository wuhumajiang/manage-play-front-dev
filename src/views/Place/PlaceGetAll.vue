<script setup>
import { ref } from "vue";
import { computed } from "vue";

//付款弹窗
const priceDialogVisible = ref(false);
// 定义详细内容的显示
const dialogFormVisible = ref(false);
// 评论弹窗
const commentVisible = ref(false);
// 控制弹窗 预约时选择时间时使用
const DrawerVisible = ref(false);
const searchContent = ref("");
const placeId_Value = ref(0);
// 评分分数筛选初始值
const lowScore = ref(0);
const highScore = ref(5);
const placeMessage = ref([
  {
    id: 0,
    name: "",
    miaoshu: "",
    picture: "",
    classify: "",
    state: "",
    price: 0,
  },
]);
// 声明详细内容的容器
const placeModel = ref({
  id: 0,
  name: "",
  miaoshu: "",
  picture: "",
  classify: "",
  state: "",
  price: 0,
});
// 搜索的内容
const name = ref("");
const classify = ref("");
const state = ref("");
import { getAllPlace } from "@/api/place.js";
const getPlaceMessage = async () => {
  let params = {
    name: name.value ? name.value : null,
    classify: classify.value ? classify.value : null,
    state: state.value ? state.value : null,
  };
  let result = await getAllPlace(params);
  placeMessage.value = result.data;
};
getPlaceMessage();
import { getPlaceDetailService } from "@/api/place.js";
const show_dialog = async (id) => {
  let params = {
    id: id,
  };
  let result = await getPlaceDetailService(params);
  placeModel.value = result.data;
  console.log("dialog before", dialogFormVisible.value);
  dialogFormVisible.value = true;
  console.log("dialog after", dialogFormVisible.value);
};
// 添加到我的收藏
import { addCollectionService } from "@/api/place.js";
import { ElMessage } from "element-plus";
const addCollecion = async (placeId) => {
  let result = await addCollectionService(placeId);
  ElMessage.success(result.message ? result.message : "添加收藏成功");
};
// 预约场地
import { addBuyService } from "@/api/place.js";
const buyModel = ref({
  placeId: 0,
  startTime: "",
  endTime: "",
});
const setPlaceId = (placeId) => {
  buyModel.value.placeId = placeId;
  console.log(buyModel.value.placeId);
  DrawerVisible.value = true;
};
const confirmBuy = async () => {
  await addBuyService(buyModel.value);
  ElMessage.success("预约成功");
  priceDialogVisible.value = false;
  DrawerVisible.value = false;
};
// 场地评论相关内容
const commentModel = ref([]);
import { getCommentByPlcaeIdService } from "@/api/comment.js";
const getComment = async (placeName) => {
  let params = {
    placeName: placeName,
  };
  let result = await getCommentByPlcaeIdService(params);
  commentModel.value = result.data;
};
// 设置好评的分数
const setGoodScore = () => {
  ((lowScore.value = 4), (highScore.value = 5));
};
const setMiddleScore = () => {
  ((lowScore.value = 3), (highScore.value = 3));
};
const setBadScore = () => {
  ((lowScore.value = 0), (highScore.value = 2));
};
const setDefaultScore = () => {
  ((lowScore.value = 0), (highScore.value = 5));
};
const filteredComments = computed(() => {
  return (commentModel.value || []).filter((item) => {
    if (!item || item.score === undefined || item.score === null) return false;
    const score = Number(item.score); // ⭐ 转成数字
    return !isNaN(score) && score >= lowScore.value && score <= highScore.value;
  });
});
// 计算价格
const totalPrice = computed(() => {
  const { startTime, endTime } = buyModel.value;
  const pricePerHour = Number(placeModel.value.price) || 0;

  if (!startTime || !endTime) return 0;

  // 将字符串转换为 Date
  const start = new Date(startTime.replace(/-/g, "/")); // 防止 Safari / IE 解析失败
  const end = new Date(endTime.replace(/-/g, "/"));

  const diffMs = end - start;
  if (diffMs <= 0) return 0;

  const hours = diffMs / (1000 * 60 * 60); // 毫秒转小时
  return (hours * pricePerHour).toFixed(2);
});
//计算小时
const totalHours = computed(() => {
  const { startTime, endTime } = buyModel.value;
  if (!startTime || !endTime) return 0;
  const start = new Date(startTime.replace(/-/g, "/"));
  const end = new Date(endTime.replace(/-/g, "/"));
  const diffMs = end - start;
  if (diffMs <= 0) return 0;
  return (diffMs / (1000 * 60 * 60)).toFixed(2);
});
//付款页面
const openPriceDialog = () => {
  if (!buyModel.value.startTime || !buyModel.value.endTime) {
    ElMessage.warning("请先选择开始和结束时间");
    return;
  }
  if (totalHours.value <= 0) {
    ElMessage.error("结束时间必须大于开始时间");
    return;
  }
  priceDialogVisible.value = true;
};
</script>

<template>
  <div class="place-page">
    <!-- 搜索区域 -->
    <el-card class="search-card">
      <div class="search-bar">
        <el-input v-model="name" placeholder="场地名" />
        <el-select v-model="classify" placeholder="分类">
          <el-option label="室外" value="室外" />
          <el-option label="室内" value="室内" />
        </el-select>
        <el-select v-model="state" placeholder="状态">
          <el-option label="营业中" value="营业中" />
          <el-option label="休息中" value="休息中" />
        </el-select>
        <el-button type="primary" @click="getPlaceMessage">搜索</el-button>
      </div>
    </el-card>

    <!-- 场地卡片 -->
    <div class="card-container">
      <el-card
        class="place-card"
        shadow="hover"
        v-for="message in placeMessage"
        :key="message.id"
      >
        <div class="card-title">{{ message.name }}</div>

        <div class="image-wrapper">
          <el-image :src="message.picture" fit="cover" />
        </div>

        <div class="card-info">
          <span class="tag">{{ message.classify }}</span>

          <div class="price">￥{{ message.price }}/小时</div>

          <div
            class="state"
            :class="message.state === '营业中' ? 'open' : 'close'"
          >
            {{ message.state }}
          </div>

          <div class="actions">
            <el-button size="small" plain @click="addCollecion(message.id)">
              收藏
            </el-button>
            <el-button
              size="small"
              type="primary"
              @click.stop="
                show_dialog(message.id);
                getComment(message.name);
              "
            >
              查看详情
            </el-button>
          </div>
        </div>
      </el-card>
    </div>

    <!-- 详情弹窗 -->
    <el-dialog v-model="dialogFormVisible" title="场地详情" width="85%">
      <el-card class="detail-card">
        <div class="detail-container">
          <div class="detail-left">
            <img :src="placeModel.picture" class="detail-img" />
          </div>

          <div class="detail-right">
            <el-descriptions border column="2" size="small">
              <el-descriptions-item label="名称">
                {{ placeModel.name }}
              </el-descriptions-item>
              <el-descriptions-item label="描述">
                {{ placeModel.miaoshu }}
              </el-descriptions-item>
              <el-descriptions-item label="分类">
                {{ placeModel.classify }}
              </el-descriptions-item>
              <el-descriptions-item label="状态">
                {{ placeModel.state }}
              </el-descriptions-item>
            </el-descriptions>

            <div class="action-box">
              <div class="price-big">￥{{ placeModel.price }}/小时</div>
              <el-button
                type="primary"
                size="large"
                :disabled="placeModel.state !== '营业中'"
                @click="setPlaceId(placeModel.id)"
              >
                立即预约
              </el-button>
            </div>
          </div>
        </div>

        <!-- 评论筛选 -->
        <!-- 评论列表 -->
        <el-card class="comment-card">
          <template #header>
            <div class="comment-header">
              <span>用户评价</span>
              <div class="comment-filter-buttons">
                <el-button type="success" @click="setGoodScore">好评</el-button>
                <el-button type="warning" @click="setMiddleScore"
                  >中评</el-button
                >
                <el-button type="danger" @click="setBadScore">差评</el-button>
                <el-button type="info" @click="setDefaultScore"
                  >全部评论</el-button
                >
              </div>
            </div>
          </template>
          <div
            class="comment-item"
            v-for="comment in filteredComments"
            :key="comment.content"
          >
            <el-rate disabled show-score v-model="comment.score" />
            <div class="comment-content">{{ comment.content }}</div>
          </div>

          <div class="comment-box">
            <div
              class="comment-item"
              v-for="comment in commentModel"
              :key="comment.content"
              v-if="
                comment &&
                comment.score !== undefined &&
                Number(comment.score) >= lowScore &&
                Number(comment.score) <= highScore
              "
            >
              <el-rate disabled show-score v-model="comment.score" />
              <div class="comment-content">{{ comment.content }}</div>
            </div>
          </div>
        </el-card>
      </el-card>
    </el-dialog>

    <!-- 预约抽屉 -->
    <el-drawer v-model="DrawerVisible" title="时间选择" size="30%">
      <div class="block">
        <span class="picker-label">开始时间</span>
        <el-date-picker
          v-model="buyModel.startTime"
          type="datetime"
          placeholder="开始时间"
          format="YYYY-MM-DD HH:mm"
          value-format="YYYY-MM-DD HH:mm:ss"
        />
      </div>

      <div class="block">
        <span class="picker-label">结束时间</span>
        <el-date-picker
          v-model="buyModel.endTime"
          type="datetime"
          placeholder="结束时间"
          format="YYYY-MM-DD HH:mm"
          value-format="YYYY-MM-DD HH:mm:ss"
        />
      </div>
      <el-button
        type="primary"
        style="margin-top: 20px; width: 100%"
        @click="openPriceDialog"
      >
        下一步
      </el-button>
    </el-drawer>
    <!-- 价格弹窗 -->
    <el-dialog
      v-model="priceDialogVisible"
      title="预约确认"
      width="400px"
      align-center
    >
      <div class="price-dialog-content">
        <p>
          <strong>预约时长：</strong>
          {{ totalHours }} 小时
        </p>
        <p>
          <strong>总价：</strong>
          <span class="price-highlight">￥{{ totalPrice }}</span>
        </p>
      </div>

      <template #footer>
        <el-button @click="priceDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmBuy"> 确认预约 </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.detail-card {
  max-width: 1200px;
  margin: 0 auto;
}
.place-page {
  background-color: #121212; /* 深黑色 */
  color: #fff; /* 默认文字白色，更清晰 */
  min-height: 100vh; /* 保证背景铺满屏幕 */
  padding: 10px;
}
// .place-page {
//   padding: 10px;
// }
.comment-filter-buttons {
  display: flex;
  gap: 12px; /* 按钮间距 */
  flex-wrap: wrap; /* 屏幕小也不会溢出 */
  margin-bottom: 16px;
}
/* 搜索 */
.search-card {
  margin-bottom: 16px;
}
.search-bar {
  display: flex;
  gap: 12px;
}

/* 卡片 */
.card-container {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.place-card {
  width: 23%;
  border-radius: 12px;
}

.card-title {
  font-weight: 600;
  margin-bottom: 8px;
}

.image-wrapper {
  height: 180px;
  border-radius: 8px;
  overflow: hidden;
  pointer-events: none; /* ⭐关键 */
}

.card-info {
  margin-top: 10px;
}

.tag {
  background: #f2f3f5;
  padding: 2px 8px;
  border-radius: 6px;
  font-size: 12px;
}

.price {
  font-size: 16px;
  font-weight: bold;
  color: #409eff;
  margin: 6px 0;
}

.state.open {
  color: #67c23a;
}
.state.close {
  color: #f56c6c;
}

.actions {
  display: flex;
  justify-content: space-between;
  margin-top: 10px;
}

/* 详情 */
.detail-container {
  display: flex;
  gap: 20px;
}
.detail-img {
  width: 100%;
  height: 240px;
  object-fit: cover;
  border-radius: 10px;
}

/* 评论 */
.comment-filter {
  margin: 20px 0;
}
.comment-box {
  border-top: 1px solid #ebeef5;
}
.comment-item {
  padding: 12px 0;
  border-bottom: 1px solid #ebeef5;
}
.comment-content {
  margin-top: 6px;
  color: #606266;
}

/* 时间选择 */
.time-picker {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.total-price {
  color: #ffd700; /* 金黄色 */
  font-weight: bold; /* 可选，加粗更醒目 */
  font-size: 16px; /* 可选，根据需要调整大小 */
  margin-top: 10px;
}
.price-dialog-content {
  font-size: 16px;
  line-height: 2;
}

.price-highlight {
  color: #ffd700;
  font-size: 20px;
  font-weight: bold;
}
.action-box {
  margin-top: 20px;
  padding: 16px;
  background: #1e1e1e;
  border-radius: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.price-big {
  font-size: 22px;
  font-weight: bold;
  color: #ffd700;
}
.place-detail-dialog {
  font-size: 15px;
  line-height: 1.7;
}

.place-detail-dialog .el-dialog__title {
  font-size: 18px;
  font-weight: 600;
}

.place-detail-dialog h3 {
  font-size: 16px;
  margin-bottom: 8px;
}

.place-detail-dialog .el-tag {
  font-size: 13px;
}

.place-detail-dialog .comment-item {
  font-size: 14px;
}
</style>

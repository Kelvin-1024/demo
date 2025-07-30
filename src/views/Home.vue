<script setup>
import { ref } from 'vue'
import { ElNotification } from 'element-plus'
import HomeFooter from '../components/homeComponents/HomeFooter.vue'



const input = ref('')
const formRef = ref(null)

// 表单规则
const rules = ref({
  input: [
    { required: true, message: '输入不能为空', trigger: ['blur', 'change'] }
  ]
})

// 处理提交
const handle = () => {
  if (!formRef.value) return
  // 验证表单
  formRef.value.validate((valid) => {
    if (valid) {
      console.log('提交数据:', input.value)
      ElNotification({
        title: '成功',
        message: '表单提交成功',
        type: 'success',
      })
    } else {
      ElNotification({
        title: '错误',
        message: '请检查输入是否正确',
        type: 'error',
      })
    }
  })
}
</script>

<template>
  <div class="common-layout">
    <el-container>
      <el-header class="header-top" style="margin-right: 60px;">Demo</el-header>
      <el-main class="main-top"> 
        <!-- 添加 el-form 表单验证 -->
        <el-form :model="{ input: input }" :rules="rules" ref="formRef">
          <el-form-item prop="input">
            <div class="input-container">
              <el-input 
                v-model="input"
                style="width: 240px"
                placeholder="请输入你的内容"
                suffix-icon="Pointer"
              />
              <el-button type="primary" class="button" @click="handle">添加</el-button>
            </div>
          </el-form-item>
        </el-form>
      </el-main>
    </el-container>
  </div>
<HomeFooter></HomeFooter>
</template>

<style>
.common-layout {
  padding-top: 10vh; 
}

.header-top {
  font-size: 68px;
  font-weight: bold;
  display: flex;
  justify-content: center;
  margin-bottom: 28px;
  color: rgb(99, 80, 117);
  text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
}

.main-top {
  display: flex;
  justify-content: center; 
  align-items: flex-start; 
}

.input-container {
  display: flex;
  align-items: center; 
}

.button{
  margin-left: 10px;
  border-radius: 15px;  /* 添加圆角 */
  padding: 0 20px;    /* 增加按钮宽度 */
  font-weight: 500;    /* 字体加粗 */
  transition: all 0.3s; /* 添加过渡效果 */
}

.button:hover {
  transform: translateY(-2px); /* 悬停效果 */
  box-shadow: 0 4px 8px rgba(0,0,0,0.1); /* 悬停阴影 */
}

/* 自定义验证提示样式 */
.el-form-item__error {
  position: absolute;
  top: 100%;
  left: 0;
  margin-top: 6px;
  color: #f56c6c;
  font-size: 12px;
  animation: fadeIn 0.3s;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-5px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
<script setup>
import {ref} from 'vue'

const fuctionList = ref([
    {id:1,title:'一、添加',content:'向列表添加新的数据项'},
    {id:2,title:'二、删除',content:'从列表中移除指定的数据项'},
    {id:3,title:'三、修改',content:'更新列表中已有的数据项内容'},
    {id:4,title:'四、过滤(计算)',content:'根据条件筛选或处理列表数据'},
])
</script>

<template>
    <div class="about-container">
      <el-card class="about-card">
        <template #header>
          <div class="card-header">
            <span>功能列表</span>
          </div>
        </template>
        <el-timeline>
          <el-timeline-item
            v-for="item in fuctionList"
            :key="item.id"
            :type="'primary'"
            size="large"
          >
            <el-card class="operation-item" shadow="hover">
              <template #header>
                <h3 class="item-title">{{ item.title }}</h3>
              </template>
              <p class="item-content">{{ item.content }}</p>
            </el-card>
          </el-timeline-item>
        </el-timeline>
      </el-card>
    </div>
  </template>
  
  <style>
  .about-container {
    padding: 20px;
    max-width: 800px;
    margin: 0 auto;
  }
  
  .about-card {
    border-radius: 8px;
  }
  
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 18px;
    font-weight: bold;
  }
  
  .operation-item {
    transition: all 0.3s;
  }
  
  .operation-item:hover {
    transform: translateY(-2px);
  }
  
  .item-title {
    margin: 0;
    color: #409EFF;
  }
  
  .item-content {
    color: #666;
    margin: 8px 0 0;
  }
  </style>
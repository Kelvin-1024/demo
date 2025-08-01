<script setup>
import { computed } from 'vue'

const props = defineProps({
  // 总数据条数
  total: {
    type: Number,
    required: true
  },
  // 当前页码
  currentPage: {
    type: Number,
    required: true
  },
  // 每页显示条数
  pageSize: {
    type: Number,
    required: true
  }
})

const emit = defineEmits(['update:currentPage'])

// 计算总页数
const totalPages = computed(() => {
  return Math.ceil(props.total / props.pageSize)
})

// 页码变化处理函数
const handlePageChange = (page) => {
  if (page < 1 || page > totalPages.value) return
  emit('update:currentPage', page)
}

// 生成页码数组
const pageNumbers = computed(() => {
  const pages = []
  const maxVisiblePages = 5 // 最多显示的页码数
  
  if (totalPages.value <= maxVisiblePages) {
    // 总页数小于等于最大显示页码数，显示所有页码
    for (let i = 1; i <= totalPages.value; i++) {
      pages.push(i)
    }
  } else {
    // 总页数大于最大显示页码数，需要处理显示逻辑
    const halfVisible = Math.floor(maxVisiblePages / 2)
    
    // 当前页靠近开始
    if (props.currentPage <= halfVisible + 1) {
      for (let i = 1; i <= maxVisiblePages - 1; i++) {
        pages.push(i)
      }
      pages.push('...')
      pages.push(totalPages.value)
    }
    // 当前页靠近结束
    else if (props.currentPage >= totalPages.value - halfVisible) {
      pages.push(1)
      pages.push('...')
      for (let i = totalPages.value - (maxVisiblePages - 2); i <= totalPages.value; i++) {
        pages.push(i)
      }
    }
    // 当前页在中间
    else {
      pages.push(1)
      pages.push('...')
      for (let i = props.currentPage - 1; i <= props.currentPage + 1; i++) {
        pages.push(i)
      }
      pages.push('...')
      pages.push(totalPages.value)
    }
  }
  
  return pages
})
</script>

<template>
  <div class="pagination-container" v-if="totalPages > 1">
    <button 
      class="pagination-btn" 
      :disabled="currentPage === 1" 
      @click="handlePageChange(currentPage - 1)"
    >
      上一页
    </button>
    
    <div class="page-numbers">
      <button 
        v-for="(page, index) in pageNumbers" 
        :key="index"
        :class="[
          'page-number', 
          page === currentPage ? 'active' : '',
          page === '...' ? 'ellipsis' : ''
        ]"
        :disabled="page === '...'"
        @click="page !== '...' && handlePageChange(page)"
      >
        {{ page }}
      </button>
    </div>
    
    <button 
      class="pagination-btn" 
      :disabled="currentPage === totalPages" 
      @click="handlePageChange(currentPage + 1)"
    >
      下一页
    </button>
  </div>
</template>

<style scoped>
.pagination-container {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 20px;
  user-select: none;
}

.pagination-btn {
  padding: 6px 12px;
  background-color: #f4f4f5;
  border: 1px solid #dcdfe6;
  color: #606266;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s;
}

.pagination-btn:hover:not(:disabled) {
  color: #409eff;
  border-color: #c6e2ff;
  background-color: #ecf5ff;
}

.pagination-btn:disabled {
  cursor: not-allowed;
  color: #c0c4cc;
}

.page-numbers {
  display: flex;
  margin: 0 10px;
}

.page-number {
  margin: 0 5px;
  min-width: 32px;
  height: 32px;
  line-height: 32px;
  text-align: center;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  background-color: #ffffff;
  color: #606266;
  cursor: pointer;
  transition: all 0.3s;
}

.page-number:hover:not(.active):not(.ellipsis) {
  color: #409eff;
  border-color: #c6e2ff;
}

.page-number.active {
  background-color: #409eff;
  color: #ffffff;
  border-color: #409eff;
  cursor: default;
}

.page-number.ellipsis {
  border: none;
  background: transparent;
  cursor: default;
}
</style>
import { defineStore } from 'pinia'

export const useDataStore = defineStore('data', {
  state: () => ({
    // 存储数据项的数组
    dataList: [],
    // 存储搜索关键词的字符串
    searchInput: '',
  }),
  
  // 定义计算属性
  getters: {
    // 根据搜索关键词筛选数据项
    filteredList: (state) => {
      // 返回包关键词数据项
      return state.dataList.filter(item =>
        item.content.toLowerCase().includes(state.searchInput.toLowerCase())
      )
    },
  },
  
  // 定义操作存储 
  actions: {
    // 添加
    addItem(content) {
      if (!content.trim()) {
        return false
      }
      const newItem = {
        // 使用时间戳作为id
        id: Date.now(), 
        content: content,
        timestamp: new Date().toLocaleString(),
      }
      this.dataList.push(newItem)
      return true
    },
    
    // 根据id删除数据项
    deleteItem(id) {
      // 删除功能
      this.dataList = this.dataList.filter(item => item.id !== id)
    },
    
    // 编辑
    updateItem(id, content) {
      if (!content.trim()) {
        return false
      }
      // 根据id编辑数据
      const item = this.dataList.find(item => item.id === id)
      if (item) {
        item.content = content
        item.timestamp = new Date().toLocaleString()
      }
      return true
    },
    
    // 搜索关键词
    setSearchInput(input) {
      this.searchInput = input
    },
  }, 
  persist: true,
})
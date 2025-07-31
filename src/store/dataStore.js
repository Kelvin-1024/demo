import { defineStore } from 'pinia'

export const useDataStore = defineStore('data', {
  state: () => ({
    dataList: [],
    searchInput: '',
  }),
  getters: {
    filteredList: (state) => {
      return state.dataList.filter(item =>
        item.content.toLowerCase().includes(state.searchInput.toLowerCase())
      )
    },
  },
  actions: {
    addItem(content) {
      if (!content.trim()) {
        return false
      }
      const newItem = {
        id: Date.now(),
        content: content,
        timestamp: new Date().toLocaleString(),
      }
      this.dataList.push(newItem)
      return true
    },
    deleteItem(id) {
      this.dataList = this.dataList.filter(item => item.id !== id)
    },
    updateItem(id, content) {
      if (!content.trim()) {
        return false
      }
      const item = this.dataList.find(item => item.id === id)
      if (item) {
        item.content = content
        item.timestamp = new Date().toLocaleString()
      }
      return true
    },
    setSearchInput(input) {
      this.searchInput = input
    },
  },
  persist: true,
})
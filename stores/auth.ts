import { defineStore } from 'pinia'
import { computed, ref } from 'vue'


const login_path = '/auth/login'

export const useAuthStore = defineStore('auth',{
  state: () => ({
    token: '',
    user: null
  }),

  actions:{
    setToken(newToken) {
      this.token = newToken
    },
    clear() {
      this.token = ''
      this.user = null
    }
  }

})

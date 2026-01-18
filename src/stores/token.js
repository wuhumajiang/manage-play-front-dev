// 定义store
import { defineStore } from 'pinia'
import { ref } from 'vue'
/*definStore 由两个参数 
第一个参数 名字 由唯一性
第二个参数 函数 函数的内部可以定义状态的所有内容 */
export const useTokenStore = defineStore('token', () => {
    // 响应式变量
    const token = ref('')
    // 定义一个函数 修改token值
    const setToken = (newToken) => {
        token.value = newToken
    }
    // 函数 移除token的值
    const removeToken = () => {
        token.value = ''
    }
    // 新增获取 token 的函数
    const getToken = () => {
        return token.value
    }

    return { token, setToken, removeToken ,getToken}
},
    {
        persist: true //持久化存储
    }
);


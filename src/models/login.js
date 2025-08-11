import * as api from '@/services/login'

export default {
  namespaced: 'login', // 命名空间为 login
  state: {}, // 状态为空对象
  effects: {
    *login({ payload }, { call, put }) { // effects 中的异步 action 用于登录
      const response = yield call(api.login, payload) // 调用 api.login 方法，使用 payload 作为参数，并返回 Promise
      if (response.code === 200) { // 如果登录成功
        yield put({ // 发送一个 put action 来保存用户信息
          type: 'save',
          payload: response.data
        })
      }
    },
    *logout(_, { put }) { // effects 中的异步 action 用于登出
      yield put({ // 发送一个 put action 来清空用户信息
        type: 'save',
        payload: {}
      })
    },
    *getList({ payload }, { call, put }) {
      const response = yield call(api.getList, payload)
      console.log(response, '**');
      return response
    }
  },
  reducers: {
    save(state, action) { // reducers 中的 action 用于保存用户信息
      return {
        ...action.payload
      }
    }
  }
}

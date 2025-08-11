export async function login(username, password) {
  return new Promise((resolve, reject) => {
    resolve({
      token: '123456',
      user: {
        id: '123456',
        username: 'admin',
        nickname: '管理员',
        avatar: 1,
        introduction: '我是超级管理员',
        roles: ['admin']
      }
    })
  })
}

export async function getList(params) {
  return new Promise((resolve, reject) => {
    resolve([
      {
        key: '1',
        name: 'John Brown',
        age: 32,
        address: 'New York No. 1 Lake Park',
        tags: ['nice', 'developer'],
      },
      {
        key: '2',
        name: 'Jim Green',
        age: 42,
        address: 'London No. 1 Lake Park',
        tags: ['loser'],
      },
      {
        key: '3',
        name: 'Joe Black',
        age: 32,
        address: 'Sydney No. 1 Lake Park',
        tags: ['cool', 'teacher'],
      },
    ])
  })
}

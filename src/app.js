export const qiankun = {
  // 子应用加载前
  async beforeLoad(props) {
    console.log('子应用加载前', props);
  },
  // 子应用挂载后
  async afterMount(props) {
    console.log('子应用挂载后', props);
  },
  // 子应用卸载后
  async afterUnmount(props) {
    console.log('子应用卸载后', props);
  },
  // master: {
  //   // 注册子应用信息
  //   apps: [
  //     {
  //       entry: 'http://localhost:8000', // html entry
  //       name: "reactApp", // 子应用名称
  //       container: "#subapp", // 子应用挂载的 div
  //       activeRule: "/app1",
  //       props: {
  //         // 子应用传值
  //         msg: {
  //           data: {
  //             mt: "you are one",
  //           },
  //         },
  //         historyMain: (value) => {
  //           history.push(value);
  //         },
  //       },
  //     },
  //     // {
  //     //   entry: SUB_REACT_SECOND, // html entry
  //     //   name: "reactAppSecond",
  //     //   container: "#subapp", // 子应用挂载的div
  //     //   activeRule: "/sec_sub",
  //     //    props: {
  //     //     // 子应用传值
  //     //     msg: {
  //     //       data: {
  //     //         mt: "you are one",
  //     //       },
  //     //     },
  //     //     historyMain: (value:any) => {
  //     //       history.push(value);
  //     //     },
  //     //   },
  //     // },
  //   ],
  // },
};

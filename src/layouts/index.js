import React from 'react';
import { Link } from 'umi';
import { Layout, Menu, Breadcrumb } from 'antd';

const { Header, Content, Footer, Sider } = Layout;

const BasicLayout = (props) => {
  window.localStorage.setItem('SYS', '1111111')
  return (
    <Layout style={{ minHeight: '100vh' }}>
      {/* 侧边栏 */}
      <Sider collapsible>
        <div className="logo" />
        <Menu theme="dark" defaultSelectedKeys={['1']} mode="inline">
          <Menu.Item key="1">
            <Link to="/">首页</Link>
          </Menu.Item>
          <Menu.Item key="2">
            <Link to="/users">用户管理</Link>
          </Menu.Item>
          <Menu.Item key="3">
            <Link to="/users/details">系统设置</Link>
          </Menu.Item>
          <Menu.Item key="4">
            <Link to="/users/viewDataFilling">查看填报数据</Link>
          </Menu.Item>
          <Menu.Item key="5">
            <Link to="/users/dataReview">数据审核</Link>
          </Menu.Item>
          <Menu.Item key="6">
            <Link to="/users/dataReview/toExamine">待审核</Link>
          </Menu.Item>
          <Menu.Item key="7">
            <Link to="/users/dataReview/viewDetails">查看详情</Link>
          </Menu.Item>
          <Menu.Item key="8">
            <Link to="/users/dataVerification">数据核验</Link>
          </Menu.Item>
          <Menu.Item key="9">
            <Link to="/users/statisticalAnalysis">统计分析</Link>
          </Menu.Item>
        </Menu>
      </Sider>

      <Layout className="site-layout">
        {/* 头部 */}
        <Header className="site-layout-background" style={{ padding: 0 }} />

        {/* 内容区域 */}
        <Content style={{ margin: '0 16px' }}>
          <div className="site-layout-background" style={{ padding: 24, minHeight: 360 }}>
            {props.children}
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default BasicLayout;

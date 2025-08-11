import React from 'react';
import { Link } from 'umi';
import EditableTable from './base/table';
import ProgressBar from './base/progressBar';
import BarForm from './base/barForm';
import EnterpriseEnergyTop from './base/enterpriseEnergyTop';
import CarbonEfficiencyLevelEvaluation from './base/carbonEfficiencyLevelEvaluation';
import './index.less';
const Layout = () => {
  return (
    <div  className="main-app">
      <h1 className='title'>主应用</h1>
      <EditableTable/>
      <ProgressBar/>
      <BarForm/>
      <EnterpriseEnergyTop/>
      <CarbonEfficiencyLevelEvaluation/>
    </div>
  );
};

export default Layout;

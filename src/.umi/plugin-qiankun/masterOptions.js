
      let options = {"masterHistoryType":"hash","base":"/","apps":[{"name":"sub-app1","entry":"http://localhost:8000","props":{"appName":"子应用1"}}]};
      export const getMasterOptions = () => options;
      export const setMasterOptions = (newOpts) => options = ({ ...options, ...newOpts });
      
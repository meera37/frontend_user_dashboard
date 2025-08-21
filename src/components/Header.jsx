import React from "react";
import { Layout, Typography, Grid } from "antd";

const { Header } = Layout;
const { Title } = Typography;
const { useBreakpoint } = Grid;

const AppHeader = () => {
  const screens = useBreakpoint(); 

  return (
    <Header
      style={{
        background: "#001529",
        padding: screens.xs ? "0 10px" : "0 24px", 
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Title
        level={screens.xs ? 4 : 3} 
        style={{
          color: "white",
          margin: 0,
          textAlign: "center",
        }}
      >
        User Management Dashboard
      </Title>
    </Header>
  );
};

export default AppHeader;



import React from "react";
import { Layout, Grid } from "antd";

const { Footer } = Layout;
const { useBreakpoint } = Grid;

const AppFooter = () => {
  const screens = useBreakpoint();

  return (
    <Footer
      style={{
        background: "#001529",
        color: "white",
        textAlign: "center",
        padding: screens.xs ? "10px" : "20px", 
        fontSize: screens.xs ? "12px" : "14px", 
      }}
    >
      © 2025 User Management Dashboard. All rights reserved.
    </Footer>
  );
};

export default AppFooter;

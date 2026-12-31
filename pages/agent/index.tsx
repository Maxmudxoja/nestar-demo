import { Stack } from "@mui/material";
import type { NextPage } from "next";
import withLayoutBasic from "../../libs/components/layout/LayoutBasic";

const AgentList: NextPage = () => {
  return (
    <div style={{ margin: "20px 0" }}>
      <Stack className="container">AGENTS LIST</Stack>
    </div>
  );
};

export default withLayoutBasic(AgentList);

import { Stack } from "@mui/material";
import type { NextPage } from "next";
import withLayoutBasic from "../../libs/components/layout/LayoutBasic";

const CS: NextPage = () => {
  return (
    <div style={{ margin: "20px 0" }}>
      <Stack className="container">CS</Stack>
    </div>
  );
};

export default withLayoutBasic(CS);

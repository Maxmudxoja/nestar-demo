import { Stack } from "@mui/material";
import type { NextPage } from "next";
import PopularProperties from "../libs/components/homepage/PopularProperties";
import TrendProperties from "../libs/components/homepage/TrendProperties";
import withLayoutMain from "../libs/components/layout/LayoutHome";

const Home: NextPage = () => {
  return (
    <Stack className={"home-page"}>
      <TrendProperties />
      <PopularProperties />
    </Stack>
  );
};

export default withLayoutMain(Home);

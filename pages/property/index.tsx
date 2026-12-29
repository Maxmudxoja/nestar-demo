import { Container } from "@mui/material";
import type { NextPage } from "next";
import withLayoutBasic from "../../libs/components/layouts/LayoutBasic";

const PropertyList: NextPage = () => {
  console.log("PROPERTYLIST COMPONENT - PAGES ROUTER");
  return <Container>PROPERTY LIST</Container>;
};

export default withLayoutBasic(PropertyList);

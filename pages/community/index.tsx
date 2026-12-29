import { useState } from "react";

const Community = () => {
  console.log("Community component-> Pages Router");
  const [title, setTitle] = useState<string>("Hello");
  return (
    <div>
      COMMUNITY{" "}
      <button onClick={() => alert("Hello MIT")} style={{ margin: "15px" }}>
        PressME
      </button>
    </div>
  );
};

export default Community;

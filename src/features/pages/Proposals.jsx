import React from "react";
import ProposalTable from "../proposals/ProposalTable";

function Proposals() {
  return (
    <div>
      <h1 className="text-secondary-700 font-black text-xl mb-8">
        پروپوزال های شما
      </h1>
      <ProposalTable />
    </div>
  );
}

export default Proposals;

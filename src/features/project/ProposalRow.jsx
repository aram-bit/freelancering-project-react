import React, { useState } from "react";
import Table from "../../ui/Table";
import truncateText from "../../utils/truncateText.js";
import Modal from "../../ui/Modal.jsx";
import ChangeProposalStatus from "./ChangeProposalStatus.jsx";
const statusStyle = [
  {
    label: "رد شده",
    className: "badge--danger",
  },
  {
    label: "در انتظار تایید",
    className: "badge--secondary",
  },
  {
    label: " تایید",
    className: "badge--success",
  },
];
function ProposalRow({ proposal, index }) {
  const { status, user } = proposal;
  const [open, setOpen] = useState(false);
  return (
    <Table.Row>
      <td>{index + 1}</td>
      <td>{user.name}</td>
      <td>
        <p>{truncateText(proposal.description, 50)}</p>
      </td>
      <td>{proposal.duration}روز</td>
      <td>{proposal.price}</td>
      <td>
        <span className={`badge ${statusStyle[status].className} `}>
          {statusStyle[status].label}
        </span>
      </td>
      <td>
        <Modal open={open} onClose={() => setOpen(false)}>
          <ChangeProposalStatus
            proposalId={proposal._id}
            onClose={() => setOpen(false)}
          />
        </Modal>
        <button onClick={() => setOpen(true)}>تغییر وضعیت</button>
      </td>
    </Table.Row>
  );
}

export default ProposalRow;

import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export default function changeProposalStatus() {
  const { isPending: isUpdating, mutateAsync: changeProposalStatus } =
    useMutation({
      mutationFn: changeProposalStatus,
      onSuccess: (data) => toast.success(data.message),
      onError: (err) => toast.error(err?.response?.data?.message),
    });
  return { isUpdating, changeProposalStatus };
}

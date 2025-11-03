import { useState } from "react";
import { Button } from "@/components/ui/button";
import { deleteTransaction } from "../../services/transactionApi";
import { Loader2 } from "lucide-react"; // shadcn icon
import { useDispatch } from "react-redux";
import AddTransactionForm from "../transaction/AddTransaction";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";

export const Table = ({ filteredData }) => {
  const [loadingId, setLoadingId] = useState(null);
  const dispatch = useDispatch();
  const [show, setShow] = useState(false);
  const [editTransaction, setEditTransaction] = useState(null);

  const deleteTransactionById = async (id) => {
    try {
      setLoadingId(id);
      await deleteTransaction(id);
    } catch (error) {
      console.error("Error deleting transaction:", error);
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="bg-white shadow rounded-xl p-6">
      <h2 className="font-semibold text-gray-700 mb-4">
        Filtered Transactions
      </h2>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b text-gray-600">
            <th className="py-2">Date</th>
            <th>Category</th>
            <th>Type</th>
            <th>Amount</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.length > 0 ? (
            filteredData.map((t, index) => (
              <tr key={t._id || index} className="border-b last:border-none">
                <td className="py-2">{t.date}</td>
                <td>{t.category}</td>
                <td
                  className={
                    t.type === "income" ? "text-green-600" : "text-red-600"
                  }
                >
                  {t.type}
                </td>
                <td>₹{t.amount.toLocaleString()}</td>
                <td className="space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-red-600"
                    onClick={() => deleteTransactionById(t._id)}
                    disabled={loadingId === t._id}
                  >
                    {loadingId === t._id ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      "Delete"
                    )}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-blue-600"
                    onClick={() => {
                      setShow(true);
                      setEditTransaction(t);
                    }}
                  >
                    Edit
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center py-4 text-gray-500">
                No transactions found
              </td>
            </tr>
          )}
        </tbody>
      </table>
      <div className="flex items-center space-x-3">
        <Dialog open={show} onOpenChange={setShow}>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Add New Transaction</DialogTitle>
            </DialogHeader>
            <AddTransactionForm
              onSubmit={() => setShow(false)}
              transaction={editTransaction}
            ></AddTransactionForm>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

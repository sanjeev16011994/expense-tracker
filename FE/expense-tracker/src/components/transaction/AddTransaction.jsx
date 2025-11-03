import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { CalendarDays, Loader2 } from "lucide-react";
import { format } from "date-fns";
import { addTransaction } from "@/services/transactionApi";
import { useDispatch, useSelector } from "react-redux";
import { createTransaction, editTransaction, fetchTransactions   } from "@/store/transactionSlice";
import { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function AddTransactionForm({ transaction = null, onSubmit }) {
  const [formData, setFormData] = useState({
    type: "",
    amount: "",
    description: "",
    category: "",
    date: new Date(),
  });

  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.transactions);

  console.log("Edit transaction:", transaction);

  // 🟡 Pre-fill when editing
  useEffect(() => {
    if (transaction) {
      setFormData({
        type: transaction.type || "",
        amount: transaction.amount || "",
        description: transaction.description || "",
        category: transaction.category || "",
        date: transaction.date ? new Date(transaction.date) : new Date(),
      });
    }
  }, [transaction]);

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.type || !formData.amount || !formData.category) {
      alert("Please fill all required fields.");
      return;
    }

    const payload = { ...formData };

    try {
      if (transaction?._id) {
        // ✏️ Edit existing
        await dispatch(
          editTransaction({ id: transaction._id, data: payload })
        );
      } else {
        // ➕ Add new
        await dispatch(createTransaction(payload));
      }

      // Refresh list after save
      dispatch(fetchTransactions());
      onSubmit?.(); // callback to close modal or refresh parent
      if (!transaction) {
        setFormData({
          type: "",
          amount: "",
          description: "",
          category: "",
          date: new Date(),
        });
      }
    } catch (error) {
      console.error("Error saving transaction:", error);
    }
  };

  return (
    <Card className="max-w-md mx-auto mt-6 w-full">
      <CardHeader>
        <CardTitle>
          {transaction ? "Edit Transaction" : "Add Transaction"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Type */}
          <div>
            <Label className="mb-3">Type</Label>
            <Select
              key={formData.type}
              value={formData.type}
              onValueChange={(value) => handleChange("type", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="income">Income</SelectItem>
                <SelectItem value="expense">Expense</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Amount */}
          <div>
            <Label className="mb-3">Amount</Label>
            <Input
              type="number"
              value={formData.amount}
              onChange={(e) => handleChange("amount", e.target.value)}
              placeholder="Enter amount"
              required
            />
          </div>

          {/* Description */}
          <div>
            <Label className="mb-3">Description</Label>
            <Input
              value={formData.description}
              onChange={(e) => handleChange("description", e.target.value)}
              placeholder="e.g. Salary or Groceries"
            />
          </div>

          {/* Category */}
          <div>
            <Label className="mb-3">Category</Label>
            <Input
              value={formData.category}
              onChange={(e) => handleChange("category", e.target.value)}
              placeholder="e.g. Food, Rent, Salary"
              required
            />
          </div>

          {/* Date Picker */}
          <div>
            <Label className="mb-3">Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start text-left font-normal"
                >
                  <CalendarDays className="mr-2 h-4 w-4" />
                  {formData.date ? format(formData.date, "PPP") : "Pick a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent align="start" className="p-0">
                <Calendar
                  mode="single"
                  selected={formData.date}
                  onSelect={(date) => date && handleChange("date", date)}
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Submit */}
          <Button type="submit" className="w-full">
            {loading && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
            {transaction ? "Update Transaction" : "Save Transaction"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

import { useState } from "react";
import { Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import AddTransactionForm from "../transaction/AddTransaction";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const handleAddTransaction = () => {
    setOpen(false);
  };

  return (
    <nav className="flex items-center justify-between bg-background text-foreground shadow px-6 py-3">
      {/* Left: Logo */}
      <div className="flex items-center space-x-2">
        <Wallet className="w-6 h-6 text-primary" />
        <span className="font-semibold text-lg">ExpenseTracker</span>
      </div>

      {/* Right: Button + Theme toggle */}
      <div className="flex items-center space-x-3">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button>Add Transaction</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Add New Transaction</DialogTitle>
            </DialogHeader>
            <AddTransactionForm onSubmit={handleAddTransaction} />
          </DialogContent>
        </Dialog>
      </div>
    </nav>
  );
};

export default Navbar;

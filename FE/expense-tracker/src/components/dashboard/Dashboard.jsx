import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import SummaryCard from "../SummaryCard/SummaryCard";

import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { CalendarDays, Loader2 } from "lucide-react";
import { format, isAfter, isBefore, isSameDay } from "date-fns"; // Import necessary date-fns functions
import { getTransactions } from "@/services/transactionApi";
import { Table } from "./Table";
import { fetchTransactions } from "@/store/transactionSlice";
import { useDispatch, useSelector } from "react-redux";

const COLORS = ["#4CAF50", "#F87171"];

const Dashboard = () => {
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [filters, setFilters] = useState({ page: 1, limit: 10 });
  const dispatch = useDispatch();
  const { list, loading } = useSelector((state) => state.transactions);

  useEffect(() => {
    dispatch(fetchTransactions());
  }, [dispatch]);

  const getUserTransactions = async () => {
    try {
      const params = {
        page: filters.page,
        limit: filters.limit,
      };

      if (categoryFilter && categoryFilter !== "all")
        params.category = categoryFilter;
      if (startDate) params.startDate = startDate.toISOString();
      if (endDate) params.endDate = endDate.toISOString();

      dispatch(fetchTransactions(params));
    } catch (error) {
      console.error("Error fetching transactions:", error);
    }
  };
  console.log(list,'sssssssssssss')
  const incomeTotal = list
    ?.filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expenseTotal = list
    ?.filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const chartData = [
    { name: "Income", value: incomeTotal },
    { name: "Expenses", value: expenseTotal },
  ];

  const barData = [
    { category: "Income", amount: incomeTotal },
    { category: "Expenses", amount: expenseTotal },
  ];

  const categories = ["all", ...new Set(list.map((t) => t.category))];

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 className="mr-2 h-10 w-10 animate-spin text-dark-600" />
        <span className="text-xl text-dark-600">Loading Transactions...</span>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-2xl font-bold text-gray-800">Summary Dashboard</h1>

      {/* 🔹 Filters */}
      <div className="flex flex-wrap items-end gap-6 bg-white p-4 rounded-xl shadow-sm">
        {/* Category Filter */}
        <div className="flex flex-col space-y-2">
          <Label>Category</Label>
          <Select
            value={categoryFilter}
            onValueChange={(value) => setCategoryFilter(value)}
          >
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Start Date */}
        <div className="flex flex-col space-y-2">
          <Label>Start Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-48 justify-start text-left font-normal"
              >
                <CalendarDays className="mr-2 h-4 w-4" />
                {format(startDate, "PPP")}
              </Button>
            </PopoverTrigger>
            <PopoverContent align="start" className="p-0">
              <Calendar
                mode="single"
                selected={startDate}
                onSelect={(date) =>
                  setStartDate(new Date(date.setHours(0, 0, 0, 0)))
                }
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* End Date */}
        <div className="flex flex-col space-y-2">
          <Label>End Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-48 justify-start text-left font-normal"
              >
                <CalendarDays className="mr-2 h-4 w-4" />
                {format(endDate, "PPP")}
              </Button>
            </PopoverTrigger>
            <PopoverContent align="start" className="p-0">
              <Calendar
                mode="single"
                selected={endDate}
                onSelect={(date) =>
                  setEndDate(new Date(date.setHours(23, 59, 59, 999)))
                }
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <SummaryCard
          title="Total Income"
          amount={incomeTotal}
          color="text-green-600"
        />
        <SummaryCard
          title="Total Expenses"
          amount={expenseTotal}
          color="text-red-600"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-gray-700 font-semibold mb-4">
            Income vs Expenses
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
                label={({ name, value }) => `${name}: ₹${value}`}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-gray-700 font-semibold mb-4">
            Income vs Expenses
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart
              data={barData}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
              <Bar dataKey="amount" fill="#6366F1">
                {barData.map((entry, index) => (
                  <Cell key={`bar-${index}`} fill={COLORS[index]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Table */}
      <Table filteredData={list} getTransactions={getUserTransactions} />
    </div>
  );
};

export default Dashboard;

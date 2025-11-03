const SummaryCard = ({ title, amount, color }) => {
  return (
    <div className="bg-white shadow rounded-xl p-5 flex flex-col justify-between text-center">
      <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
      <p className={`text-2xl font-bold mt-2 ${color}`}>₹{amount.toLocaleString()}</p>
    </div>
  );
};

export default SummaryCard;

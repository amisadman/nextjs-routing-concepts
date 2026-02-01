const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const AnalyticsPage = async () => {
  await wait(4000);
  return (
    <div className="border border-2 border-red-600 py-30">
      This is analytics Page
    </div>
  );
};

export default AnalyticsPage;

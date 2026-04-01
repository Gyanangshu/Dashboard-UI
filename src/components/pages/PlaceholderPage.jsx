import pageImage from "../../assets/404.webp";

export default function PlaceholderPage({ title }) {
  return (
    <div className="flex h-full min-h-[60vh] flex-col items-center justify-center gap-6 text-center">
      <img src={pageImage} alt="Page under construction" className="h-1/2 rounded-lg shadow-xl" />
      <h2 className="text-base"><span className="text-gray-700  font-semibold ">{title} </span>page will be available soon!!</h2>
    </div>
  );
};
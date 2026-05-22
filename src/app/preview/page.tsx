import Tooltip from "@/src/components/ui/tooltip/tooltip";
import Footer from "../../components/blocks/footer/Footer";

export default function Home() {
  return (
    <div className="m-20">
      <Tooltip tooltipText="Delete item">
        <div className="bg-red-500 text-white px-4 py-2 rounded">
          Delete
        </div>
      </Tooltip>
    </div>
  );
}

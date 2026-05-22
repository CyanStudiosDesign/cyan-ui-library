"use client";
import { useState, createContext, useContext } from "react";
import { ChevronsUpDown } from "lucide-react";

const CollapsibleContext = createContext<any>(null);
function Collapsible({ children }: any) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <CollapsibleContext.Provider value={{ isOpen, setIsOpen }}>
      <div>{children}</div>
    </CollapsibleContext.Provider>
  );
}

function CollapsibleTrigger() {
  const { isOpen, setIsOpen } = useContext(CollapsibleContext);
  return (
    <button
      onClick={() => setIsOpen(!isOpen)}
      className="w-10 h-10 rounded-lg border border-gray-200 bg-gray-50 flex items-center justify-center hover:bg-gray-50 transition hover:bg-gray-100 active:scale-95"
    >
      <ChevronsUpDown className="h-4 w-4 text-gray-500" />
    </button>
  );
}

function CollapsibleContent({ children, alwaysVisible = false }: any) {
  const { isOpen } = useContext(CollapsibleContext);
  return !alwaysVisible && !isOpen ? null : <div>{children}</div>;
}

export default function OrderCollapsible() {
  return (
    <div className="w-full  max-w-md mx-auto px-4 py-6 sm:px-6">
      <Collapsible>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold sm:text-xl">Order #4189</h2>
          <CollapsibleTrigger />
        </div>

        <div className="flex flex-col gap-2">
          <CollapsibleContent alwaysVisible>
            <div className="flex items-center justify-between rounded-xl border border-gray-200 px-4 py-3 sm:px-5 sm:py-4">
              <span className="text-sm text-gray-400">Status</span>
              <span className="text-sm font-semibold">Shipped</span>
            </div>
          </CollapsibleContent>

          <CollapsibleContent>
            <div className="rounded-xl border border-gray-200 px-4 py-3 sm:px-5 sm:py-4">
              <p className="text-sm font-semibold mb-0.5">Shipping address</p>
              <p className="text-sm text-gray-400">
                100 Market St, San Francisco
              </p>
            </div>
          </CollapsibleContent>

          <CollapsibleContent>
            <div className="rounded-xl border border-gray-200 px-4 py-3">
              <p className="text-sm font-semibold mb-1">Items</p>
              <p className="text-sm text-gray-400">2x Studio Headphones</p>
            </div>
          </CollapsibleContent>
        </div>
      </Collapsible>
    </div>
  );
}

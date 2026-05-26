
import React from "react";
const data=[
    {
       Invoice :"INV001",
       Status : "Paid",
       Method : "Credit Card",
       Amount : "$2500.00"
    },
    {
       Invoice :"INV002",
       Status : "UnPaid",
       Method : "PayPal",
       Amount : "$250.00"
    },
    {
       Invoice :"INV003",
       Status : "UnPaid",
       Method : "Bank Transfer",
       Amount : "$2520.00"
    },
    {
       Invoice :"INV004",
       Status : "Paid",
       Method : "Credit Card",
       Amount : "$250.00"
    },
    {
       Invoice :"INV005",
       Status : "UnPaid",
       Method : "PayPal",
       Amount : "$2540.00"
    },
    {
       Invoice :"INV006",
       Status : "Pending",
       Method : "Credit Card",
       Amount : "$350.00"
    },
    {
       Invoice :"INV007",
       Status : "UnPaid",
       Method : "Credit Card",
       Amount : "$2500.00"
    },
    {
       Invoice :"INV008",
       Status : "UnPaid",
       Method : "Credit Card",
       Amount : "$250.00"
    }
]

export default function Body(){
    return(
        <div className="flex justify-center items-center h-screen w-full flex-col gap-4">
  <table className=" w-[500px] border-collapse  text-white">
    <thead>
    <tr className=" hover:bg-zinc-800 border-b border-zinc-800 ">
        <th className="p-2 text-left">Invoice</th>
        <th className="p-2 text-left ">Status</th>
        <th className="p-2 text-left">Method</th>
        <th className="p-2 w-[200px] text-right">Amount</th>
    </tr>
    </thead>
    <tbody >
        {data.map((data)=>(
        <tr className="hover:bg-zinc-800 border-b border-zinc-800"  key ={data.Invoice} >
            <td className=" p-2">{data.Invoice}</td>
            
            <td className=" p-2">{data.Status}</td>
            <td className=" p-2">{data.Method}</td>
            <td className=" p-2 text-right">{data.Amount}</td>
        </tr>))}
    </tbody>
    <tfoot>
        <tr className="border-t border-zinc-800 bg-zinc-900 hover:bg-zinc-800 font-bold">
            <td colSpan={3} className="p-2">Total</td>
            <td className="text-right p-2">$2,500.00</td>
        </tr>
    </tfoot>
  </table>
  <div className="text-zinc-400">A list of your recent invoices.</div>
  </div>);
}
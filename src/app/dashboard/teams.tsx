


import CustomeFooter from "@/components/custom/footer"
import data from "./data.json"
import { DataTable } from "@/components/dashboard/data-table"

export default function TeamScreen() {
  return (
   
       <>
        
        <div className="p-5">
       
              <DataTable data={data} />
            </div>
            <CustomeFooter/>
      
      
       </>
  )
}

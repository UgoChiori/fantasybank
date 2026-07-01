
// import React from "react";



// export default function Layout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>)  {
//   return (
//     <div className="flex font-sans border border-black ">
//         {/* <DashboardLayout> */}
//             {children}
//         {/* </DashboardLayout> */}
//         </div>

//   )
// }



import React from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex font-sans border border-green-900  ">
      <DashboardLayout
    
      >
        {children}
      </DashboardLayout>


    </div>
  );
}




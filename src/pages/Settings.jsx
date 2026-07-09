import React from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { FiUser, FiBell, FiMoon, FiShield, FiLogOut } from "react-icons/fi";
import { useTheme } from "../context/ThemeContext";

export default function Settings() {

  const { darkMode, toggleTheme } = useTheme();

  return (
    <div
      className={`flex h-screen transition-all duration-500 ${
        darkMode
          ? "bg-[#090B12] text-white"
          : "bg-gradient-to-br from-gray-50 via-white to-gray-100 text-gray-900"
      }`}
    >

      <Sidebar />

      <div className="flex-1 flex flex-col">

        <Navbar />


        <main className="flex-1 overflow-y-auto p-8">


          <div className="max-w-5xl mx-auto">


            {/* HEADER */}

            <div className="mb-8">

              <h1
                className={`text-4xl font-extrabold ${
                  darkMode ? "text-white" : "text-gray-900"
                }`}
              >
                Settings
              </h1>

              <p
                className={`mt-2 ${
                  darkMode ? "text-gray-400" : "text-gray-500"
                }`}
              >
                Manage your account preferences and application settings.
              </p>

            </div>





            {/* PROFILE CARD */}

            <SectionCard darkMode={darkMode}>

              <div className="flex items-center gap-4 mb-6">

                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center text-xl font-bold">
                  R
                </div>


                <div>
                  <h2 className="font-bold text-lg">
                    Riya
                  </h2>

                  <p className="text-sm text-gray-500">
                    Pro User
                  </p>
                </div>

              </div>



              <div className="grid grid-cols-2 gap-5">


                <Input
                  label="Full Name"
                  value="Riya"
                  darkMode={darkMode}
                />


                <Input
                  label="Email"
                  value="riya@example.com"
                  darkMode={darkMode}
                />

              </div>


            </SectionCard>






            {/* APPEARANCE */}

            <SectionCard darkMode={darkMode}>


              <div className="flex items-center justify-between">


                <div className="flex items-center gap-3">

                  <div className="p-3 rounded-xl bg-purple-100 text-purple-600">
                    <FiMoon />
                  </div>


                  <div>

                    <h2 className="font-semibold">
                      Dark Mode
                    </h2>

                    <p className="text-sm text-gray-500">
                      Enable dark theme across the application.
                    </p>

                  </div>


                </div>




                <button
                  onClick={toggleTheme}
                  className={`w-14 h-7 rounded-full transition relative ${
                    darkMode
                      ? "bg-purple-600"
                      : "bg-gray-300"
                  }`}
                >

                  <span
                    className={`absolute top-1 w-5 h-5 rounded-full bg-white transition ${
                      darkMode
                        ? "left-8"
                        : "left-1"
                    }`}
                  />

                </button>


              </div>


            </SectionCard>







            {/* NOTIFICATIONS */}


            <SectionCard darkMode={darkMode}>


              <SettingRow
                icon={<FiBell />}
                title="Email Notifications"
                desc="Receive updates about your emails."
                darkMode={darkMode}
              />


              <SettingRow
                icon={<FiShield />}
                title="Security Alerts"
                desc="Get notified about account activity."
                darkMode={darkMode}
              />


            </SectionCard>






            {/* ACCOUNT */}

            <SectionCard darkMode={darkMode}>


              <h2 className="font-semibold mb-5">
                Account
              </h2>



              <button
                className="
                flex items-center gap-3
                px-5 py-3
                rounded-xl
                bg-red-500
                hover:bg-red-600
                text-white
                transition
                "
              >

                <FiLogOut />

                Logout

              </button>


            </SectionCard>



          </div>


        </main>


      </div>


    </div>
  );
}





/* ---------------- COMPONENTS ---------------- */


function SectionCard({children,darkMode}){

return(

<div
className={`p-6 rounded-3xl border mb-6 transition ${
darkMode
?"bg-[#11141D] border-gray-800"
:"bg-white border-gray-200 shadow-sm"
}`}
>

{children}

</div>

)

}





function Input({label,value,darkMode}){


return(

<div>

<p className="text-sm text-gray-500 mb-2">
{label}
</p>


<input

value={value}

readOnly

className={`w-full px-4 py-3 rounded-xl border outline-none ${
darkMode
?"bg-[#090B12] border-gray-700 text-white"
:"bg-white border-gray-200"
}`}

/>


</div>


)

}





function SettingRow({icon,title,desc,darkMode}){


return(

<div
className="flex items-center justify-between py-4 border-b last:border-none"
>


<div className="flex items-center gap-4">


<div
className={`p-3 rounded-xl ${
darkMode
?"bg-gray-800 text-purple-400"
:"bg-gray-100 text-gray-700"
}`}
>

{icon}

</div>


<div>

<h3 className="font-medium">
{title}
</h3>


<p className="text-sm text-gray-500">
{desc}
</p>


</div>


</div>



<button
className="
w-11 h-6
rounded-full
bg-gray-300
relative
"
>

<span
className="
absolute
top-1
left-1
w-4
h-4
bg-white
rounded-full
"
/>


</button>


</div>

)

}
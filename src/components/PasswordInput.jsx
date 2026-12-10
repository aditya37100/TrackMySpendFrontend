import { useState } from "react";
import { HiEyeOff,HiEye } from "react-icons/hi";

export function PasswordInput({password,setPassword}){
         const [touched,setTouched]= useState(false);
         const [showPassword, setShowPassword] = useState(false);

         // Password validation: 5-50 characters with at least one special character
         const specialChars = /[!@#$%^&*(),.?":{}|<>]/;
         const isValid = password.length >= 5 && password.length <= 50 && specialChars.test(password);

         //labelcolor
         let labelcolor= "text-customIndigoDark dark:text-customLavender";
         if(touched && !isValid){
            labelcolor= "text-red-500";
         }
         //bordercolor
         let inputBorder = "border-gray-300 text-gray-900 focus:ring-blue-500 focus:border-blue-500";
         if (touched && !isValid) {
           inputBorder = "border-red-500 text-red-700 focus:ring-red-500 focus:border-red-500";
         }

         const showError = touched && !isValid;


   return (
     <div className="w-full flex flex-col mb-3">
       <div className={`text-sm font-medium pb-1.5 ${labelcolor}`}>Password</div>
       <div className="relative flex items-center w-full">
         <span 
           className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500 cursor-pointer"
           onClick={() => setShowPassword(!showPassword)}
         >
           {showPassword ? (
             <HiEye className="w-5 h-5" />
           ) : (
             <HiEyeOff className="w-5 h-5" />
           )}
         </span>

         <input 
           id="password"
           type={showPassword ? "text" : "password"}
           placeholder="Enter your Password"
           value={password}
           onBlur={()=> setTouched(true)}
           onInput={(e)=> setPassword(e.target.value)}
           className={`font-segoe pl-10 p-2.5 w-full text-sm rounded-lg shadow-sm border bg-white dark:bg-gray-800 dark:text-white dark:border-gray-600 ${inputBorder}`}
           required     
         />
       </div>
       {showError ? (
         <p className="mt-1 text-sm text-red-600">
           <span className="font-medium">Oops!</span> Password must be 5-50 characters with at least one special character (!@#$%^&amp;*(),.?&quot;:&#123;&#125;|&lt;&gt;).
         </p>
       ) : null}
     </div>
   );
}
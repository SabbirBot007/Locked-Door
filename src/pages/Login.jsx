import { useState } from "react"

function Login() {
  const realPass = "Sabbir"
  const [password, setPassword] = useState("")

  const [message, setMessage] = useState("🔒 Door is Locked")
  const [message2, setMessage2] = useState(" ")

  const handleUnlock = (enteredPass) => {
    if(enteredPass === realPass){
      setMessage("🔓 Door is Unlocked!")
      setMessage2("😎 Access Granted! Welcome, Boss!")
    } else {
      setMessage("🔓 Door is Locked!")
      setMessage2("😂 Wrong PIN! Nice try, hacker!")
    }
  }

  return (
    <div className="bg-[#020617] flex flex-col justify-center items-center h-screen">
        <div className="bg-[#FFFFFF] p-8 pt-13 rounded-3xl text-center md:w-md w-full">
            <span className="text-4xl p-3 bg-[#E0E7FF] rounded-full">🔐</span>
            <p className="pt-8 text-3xl font-bold text-[#1E293B]">Smart Door Lock</p>
            <p className="text-[#6A798F] p-3">Enter your PIN to unlock the door</p>

            <div className="pt-5">
              <p className="font-bold bg-[#F1F5F9] text-[#334155] py-3 text-[20px] rounded-2xl w-full">{message}</p>
              <div className="pt-5">
                <p className="font-extrabold text-[15px] text-[#334155] text-left">Enter Pin</p>
                <input 
                  className="border w-full text-center p-3 rounded-2xl border-[#F0F3F7]" type="password"
                  placeholder="••••" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button onClick={() => handleUnlock(password)} className="bg-[#4F46E5] w-full p-3 rounded-2xl mt-5 text-[20px] font-bold text-white hover:bg-[#4338CA]">🔓 Unlock Door</button>
                <h2 className="font-bold mt-5 text-[#334155] py-1 text-[20px] rounded-2xl w-full">{message2}</h2>
              </div>
            </div>
        </div>

        <p className="text-[#748094] text-center pt-5">🔐 Secure Access System</p>
    </div>
  )
}

export default Login 

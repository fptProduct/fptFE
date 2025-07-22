import React from "react"

const HeaderSignin = () => {
    return (
        <header className="flex items-center justify-between p-4 md:border-none border-b border-[#2D2B33]">
            <div className="flex items-center gap-1">
                <img src="/src/assets/Type=type2.svg" className="w-24 h-6" alt="" />
            </div>
            <div className="flex-center gap-2">
                <img src="/src/assets/Union.svg" className="size-4" alt="" />
                <button className="text-white transition-colors text-sm">
                    Se connecter
                </button>
            </div>
        </header>
    )
}

export default HeaderSignin
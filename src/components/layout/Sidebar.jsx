"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
    FaHome,
    FaReceipt,
    FaHistory,
    FaSearch,
    FaSignOutAlt
} from "react-icons/fa";

const menus = [

    {
        name: "Dashboard",
        href: "/dashboard",
        icon: <FaHome />
    },

    {
        name: "Create Receipt",
        href: "/create-receipt",
        icon: <FaReceipt />
    },

    {
        name: "Receipt History",
        href: "/history",
        icon: <FaHistory />
    },

    {
        name: "Verify Receipt",
        href: "/verify",
        icon: <FaSearch />
    }

];

export default function Sidebar() {

    const pathname = usePathname();

    return (

        <aside className="w-72 bg-slate-900 text-white min-h-screen flex flex-col">

            <div className="p-6 border-b border-slate-700">

                <h1 className="text-2xl font-bold">

                    Agastya Park

                </h1>

                <p className="text-sm text-slate-400">

                    Receipt Management

                </p>

            </div>

            <nav className="flex-1 mt-5">

                {

                    menus.map((item) => (

                        <Link

                            key={item.href}

                            href={item.href}

                            className={`

                                flex

                                items-center

                                gap-3

                                px-6

                                py-4

                                transition

                                ${pathname === item.href

                                    ? "bg-blue-600"

                                    : "hover:bg-slate-800"

                                }

                            `}

                        >

                            <span className="text-lg">

                                {item.icon}

                            </span>

                            {item.name}

                        </Link>

                    ))

                }

            </nav>

            <div className="p-5 border-t border-slate-700">

                <button

                    className="flex items-center gap-3 text-red-400 hover:text-red-300"

                >

                    <FaSignOutAlt />

                    Logout

                </button>

            </div>

        </aside>

    );

}
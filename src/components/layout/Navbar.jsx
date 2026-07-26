"use client";

import { FaUserCircle } from "react-icons/fa";

export default function Navbar() {

    return (

        <header

            className="

            h-20

            bg-white

            shadow

            px-8

            flex

            items-center

            justify-between

        "

        >

            <div>

                <h2 className="text-2xl font-bold text-slate-800">

                    Dashboard

                </h2>

                <p className="text-gray-500">

                    Welcome Administrator

                </p>

            </div>

            <div className="flex items-center gap-3">

                <FaUserCircle

                    size={42}

                    className="text-blue-600"

                />

                <div>

                    <h4 className="font-semibold">

                        Admin

                    </h4>

                    <p className="text-sm text-gray-500">

                        Receipt Manager

                    </p>

                </div>

            </div>

        </header>

    );

}
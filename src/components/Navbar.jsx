import React, { useState } from "react";
import images from "../assets/images";
import { Search, UserCircle, ShoppingBag, MenuIcon, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const [msOpen, setMsOpen] = useState(false);

  const { user } = useAuth()

  return (
    <>
      <div className="flex justify-center bg-gray-100 py-3">
        <div className="flex items-center w-11/12">
          <button className="md:hidden">
            <MenuIcon className="mr-4" />
          </button>

          <div className="flex-1">
            <img src={images.energize_logo} alt="" />
            <h1>{ user.name }</h1>
          </div>

          <div className="hidden md:flex flex-6 align-middle justify-end gap-6 font-medium">
            <button>Product</button>

            <button>Contact us</button>

            <div className="flex items-center justify-end p-1 gap-2.5 bg-white rounded-sm">
              <Search />
              <input className="outline-0" type="text" placeholder="Search" />
            </div>

            <div className="flex items-center">
              <button className="flex gap-2.5 align-middle">
                Login
                <UserCircle />
              </button>
            </div>

            <button>
              <ShoppingBag />
            </button>
          </div>

          <div className="flex flex-4 md:hidden justify-end items-center gap-4">
            <button onClick={() => {
              msOpen ? setMsOpen(false) : setMsOpen(true)
            }}>

            {
              msOpen ? ( <X /> ) : ( <Search /> )
            }

            </button>

            <button className="flex gap-2.5 align-middle">
              <UserCircle />
            </button>

            <button>
              <ShoppingBag />
            </button>
          </div>
        </div>
      </div>

      {/* ------------MOBILE SEARCH BAR---------- */}

      {msOpen ? (
        <div className="bg-gray-100 w-full flex items-center justify-center gap-4 border-2 py-4">
          <input
            type="text"
            className="border rounded-3xl border-gray-400 p-1"
            placeholder="Input your search..."
          />

          <button>
            <Search />
          </button>
        </div>
      ) : (
        <></>
      )}
    </>
  );
};

export default Navbar;
